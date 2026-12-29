<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Spatie\Permission\Traits\HasRoles;

class User extends Authenticatable
{
    use HasFactory, HasRoles, Notifiable;

    protected $fillable = [
        'name',
        'email',
        'password',
        'role',
        'is_admin',
    ];

    protected $hidden = [
        'password',
        'remember_token',
    ];

    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
            'is_admin' => 'boolean',
        ];
    }

    public function isAdmin(): bool
    {
        return $this->role === 'admin' || (bool) $this->is_admin;
    }

    public function isMarketing(): bool
    {
        return $this->role === 'marketing';
    }

    public function isNormalUser(): bool
    {
        if ($this->isAdmin() || $this->isMarketing()) {
            return false;
        }

        return $this->role === 'user' || empty($this->role);
    }

    public function blogs()
    {
        return $this->hasMany(
            Blog::class,
            'user_id'
        );
    }
}
