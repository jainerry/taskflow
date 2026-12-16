<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use RuntimeException;
use Tests\TestCase;

class AuthenticationTest extends TestCase
{
    use RefreshDatabase;

    /**
     * Prevent test migrations from running
     * against the development database.
     */
    protected function beforeRefreshingDatabase(): void
    {
        if (
            !app()->environment('testing') ||
            config('database.default') !== 'sqlite' ||
            config('database.connections.sqlite.database') !== ':memory:' ||
            !empty(config('database.connections.sqlite.url'))
        ) {
            throw new RuntimeException(
                'Tests require an isolated SQLite in-memory database.'
            );
        }
    }

    /**
     * Reusable registration payload.
     */
    private function validRegistrationData(): array
    {
        return [
            'name' => 'TaskFlow Test User',
            'email' => 'taskflow@example.com',
            'password' => 'ExamplePassword123!',
            'password_confirmation' => 'ExamplePassword123!',
        ];
    }

    /**
     * 1. User can register successfully.
     */
    public function test_user_can_register_successfully(): void
    {
        $response = $this->postJson(
            '/api/register',
            $this->validRegistrationData()
        );

        $response
            ->assertCreated()
            ->assertJsonPath(
                'data.name',
                'TaskFlow Test User'
            )
            ->assertJsonPath(
                'data.email',
                'taskflow@example.com'
            )
            ->assertJsonMissingPath('data.password')
            ->assertJsonMissingPath('data.remember_token');

        $this->assertDatabaseHas('users', [
            'email' => 'taskflow@example.com',
        ]);

        $user = User::where(
            'email',
            'taskflow@example.com'
        )->firstOrFail();

        $this->assertAuthenticatedAs($user, 'web');
    }

    /**
     * 2. Registration requires valid fields.
     */
    public function test_registration_requires_fields(): void
    {
        $response = $this->postJson(
            '/api/register',
            []
        );

        $response
            ->assertUnprocessable()
            ->assertJsonValidationErrors([
                'name',
                'email',
                'password',
            ]);

        $this->assertDatabaseCount('users', 0);

        $this->assertGuest('web');
    }

    /**
     * 3. Duplicate email addresses are rejected.
     */
    public function test_duplicate_email_is_rejected(): void
    {
        User::factory()->create([
            'email' => 'taskflow@example.com',
        ]);

        $response = $this->postJson(
            '/api/register',
            $this->validRegistrationData()
        );

        $response
            ->assertUnprocessable()
            ->assertJsonValidationErrors('email');

        $this->assertDatabaseCount('users', 1);

        $this->assertGuest('web');
    }

    /**
     * 4. Password confirmation must match.
     */
    public function test_password_confirmation_must_match(): void
    {
        $data = $this->validRegistrationData();

        $data['password_confirmation'] =
            'DifferentPassword123!';

        $response = $this->postJson(
            '/api/register',
            $data
        );

        $response
            ->assertUnprocessable()
            ->assertJsonValidationErrors('password');

        $this->assertDatabaseCount('users', 0);
    }

    /**
     * 5. Weak passwords are rejected.
     */
    public function test_weak_password_is_rejected(): void
    {
        $data = $this->validRegistrationData();

        $data['password'] = '123';
        $data['password_confirmation'] = '123';

        $response = $this->postJson(
            '/api/register',
            $data
        );

        $response
            ->assertUnprocessable()
            ->assertJsonValidationErrors('password');

        $this->assertDatabaseCount('users', 0);
    }

    /**
     * 6. Registered passwords are hashed.
     */
    public function test_registered_password_is_hashed(): void
    {
        $data = $this->validRegistrationData();

        $this->postJson(
            '/api/register',
            $data
        )->assertCreated();

        $user = User::where(
            'email',
            $data['email']
        )->firstOrFail();

        $this->assertNotSame(
            $data['password'],
            $user->password
        );

        $this->assertTrue(
            Hash::check(
                $data['password'],
                $user->password
            )
        );
    }

    /**
     * 7. Registered user can log in.
     */
    public function test_user_can_login_successfully(): void
    {
        $user = User::factory()->create([
            'email' => 'taskflow@example.com',
            'password' => Hash::make(
                'ExamplePassword123!'
            ),
        ]);

        $response = $this->postJson('/api/login', [
            'email' => $user->email,
            'password' => 'ExamplePassword123!',
        ]);

        $response
            ->assertOk()
            ->assertJsonPath('data.id', $user->id)
            ->assertJsonPath('data.email', $user->email)
            ->assertJsonMissingPath('data.password');

        $this->assertAuthenticatedAs($user, 'web');
    }

    /**
     * 8. Incorrect login credentials are rejected.
     */
    public function test_incorrect_password_is_rejected(): void
    {
        $user = User::factory()->create([
            'password' => Hash::make(
                'ExamplePassword123!'
            ),
        ]);

        $response = $this->postJson('/api/login', [
            'email' => $user->email,
            'password' => 'WrongPassword123!',
        ]);

        $response
            ->assertUnprocessable()
            ->assertJsonValidationErrors('email');

        $this->assertGuest('web');
    }

    /**
     * 9. Login requires email and password.
     */
    public function test_login_requires_credentials(): void
    {
        $response = $this->postJson(
            '/api/login',
            []
        );

        $response
            ->assertUnprocessable()
            ->assertJsonValidationErrors([
                'email',
                'password',
            ]);

        $this->assertGuest('web');
    }

    /**
     * 10. Authenticated users can retrieve their profile.
     */
    public function test_authenticated_user_can_view_profile(): void
    {
        $user = User::factory()->create();

        $response = $this
            ->actingAs($user, 'web')
            ->getJson('/api/user');

        $response
            ->assertOk()
            ->assertJsonPath('data.id', $user->id)
            ->assertJsonPath('data.name', $user->name)
            ->assertJsonPath('data.email', $user->email)
            ->assertJsonMissingPath('data.password')
            ->assertJsonMissingPath('data.remember_token');
    }

    /**
     * 11. Guests cannot retrieve authenticated user data.
     */
    public function test_guest_cannot_access_profile(): void
    {
        $response = $this->getJson('/api/user');

        $response->assertUnauthorized();

        $this->assertGuest('web');
    }

    /**
     * 12. Authenticated users can log out.
     */
    public function test_user_can_logout_successfully(): void
    {
        $user = User::factory()->create();

        $response = $this
            ->actingAs($user, 'web')
            ->postJson('/api/logout');

        $response
            ->assertOk()
            ->assertJsonPath(
                'message',
                'Logout successful.'
            );

        $this->assertGuest('web');
    }
}