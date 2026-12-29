<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('blog_likes', function (Blueprint $table) {
            $table->id();

            $table->foreignId('blog_id')
                ->constrained('blogs')
                ->cascadeOnDelete();

            $table->foreignId('user_id')
                ->nullable()
                ->constrained('users')
                ->nullOnDelete();

            $table->string('ip_address', 45)->nullable();

            $table->timestamps();

            $table->unique(
                ['blog_id', 'user_id'],
                'blog_likes_blog_user_unique'
            );
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('blog_likes');
    }
};
