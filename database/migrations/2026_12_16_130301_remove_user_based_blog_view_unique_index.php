<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        foreach (Schema::getIndexes('blog_views') as $index) {
            $columns = $index['columns'];

            sort($columns);

            if (
                $index['unique'] &&
                !$index['primary'] &&
                $columns === ['blog_id', 'user_id']
            ) {
                Schema::table('blog_views', function (Blueprint $table) use ($index) {
                    $table->dropUnique(
                        $index['name']
                    );
                });
            }
        }
    }

    public function down(): void
    {
        throw new \RuntimeException(
            'Restoring user-based uniqueness requires reviewing existing records.'
        );
    }
};