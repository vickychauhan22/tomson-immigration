
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('enquiries', function (Blueprint $table) {
            $table->string('name', 120);
            $table->string('email', 190);
            $table->string('phone', 30);
            $table->string('country', 100)->nullable();
            $table->string('category', 100)->nullable();
            $table->string('education', 160)->nullable();
            $table->string('experience', 160)->nullable();
            $table->text('message')->nullable();
            $table->string('status')->default('pending');
        });
    }

    public function down(): void
    {
        Schema::table('enquiries', function (Blueprint $table) {
            $table->dropColumn([
                'name',
                'email',
                'phone',
                'country',
                'category',
                'education',
                'experience',
                'message',
                'status'
            ]);
        });
    }
};

