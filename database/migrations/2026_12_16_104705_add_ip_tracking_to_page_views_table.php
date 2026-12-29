<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('page_views', function (Blueprint $table) {
            $table->string('ip_hash', 64)
                ->nullable()
                ->index();

            $table->string('ip_view_key', 64)
                ->nullable()
                ->unique();
        });
    }

    public function down(): void
    {
        Schema::table('page_views', function (Blueprint $table) {
            $table->dropUnique(['ip_view_key']);

            $table->dropIndex(['ip_hash']);

            $table->dropColumn([
                'ip_hash',
                'ip_view_key',
            ]);
        });
    }
};