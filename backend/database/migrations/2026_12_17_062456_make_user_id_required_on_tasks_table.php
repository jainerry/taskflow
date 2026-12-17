<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        $unassignedTasks = DB::table('tasks')
            ->whereNull('user_id')
            ->count();

        if ($unassignedTasks > 0) {
            throw new RuntimeException(
                'Cannot enforce task ownership. '
                ."{$unassignedTasks} unassigned tasks remain."
            );
        }

        Schema::table('tasks', function (Blueprint $table) {
            $table->unsignedBigInteger('user_id')
                ->nullable(false)
                ->change();
        });
    }

    public function down(): void
    {
        Schema::table('tasks', function (Blueprint $table) {
            $table->unsignedBigInteger('user_id')
                ->nullable()
                ->change();
        });
    }
};
