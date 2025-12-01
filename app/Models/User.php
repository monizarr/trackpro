<?php

namespace App\Models;

// use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;

class User extends Authenticatable
{
    /** @use HasFactory<\Database\Factories\UserFactory> */
    use HasFactory, Notifiable;

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'name',
        'email',
        'password',
        'role_id',
    ];

    /**
     * Default attributes values.
     *
     * @var array
     */
    protected $attributes = [
        'role_id' => null,
    ];

    /**
     * The attributes that should be hidden for serialization.
     *
     * @var list<string>
     */
    protected $hidden = [
        'password',
        'remember_token',
    ];

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
        ];
    }

    public function role()
    {
        return $this->belongsTo(Role::class);
    }

    public function hasRole($roleName)
    {
        return $this->role && $this->role->name === $roleName;
    }

    public function isOwner()
    {
        return $this->hasRole('owner');
    }

    public function isKepalaGudang()
    {
        return $this->hasRole('kepala_gudang');
    }

    public function isKepalaProduksi()
    {
        return $this->hasRole('kepala_produksi');
    }

    public function isPemotong()
    {
        return $this->hasRole('pemotong');
    }

    public function isPenjahit()
    {
        return $this->hasRole('penjahit');
    }

    public function isFinishing()
    {
        return $this->hasRole('finishing');
    }
}
