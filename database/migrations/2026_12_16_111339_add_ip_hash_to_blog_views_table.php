<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('blog_views', function (Blueprint $table) {
            $table->unsignedBigInteger('user_id')
                ->nullable()
                ->change();

            $table->string('ip_hash', 64)
                ->nullable()
                ->after('user_id');

            $table->unique(
                ['blog_id', 'ip_hash'],
                'blog_views_blog_ip_unique'
            );

            $table->index('ip_hash');
        });
    }

    public function down(): void
    {
        Schema::table('blog_views', function (Blueprint $table) {
            $table->dropUnique('blog_views_blog_ip_unique');
            $table->dropIndex(['ip_hash']);
            $table->dropColumn('ip_hash');
        });
    }
};