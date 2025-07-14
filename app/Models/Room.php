<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Room extends Model
{
    use HasFactory;

    protected $casts = [
        'services' => 'array'
    ];

    protected $fillable = [
        'name',
        'slug',
        'description',
        'price',
        'size',
        'capacity',
        'services',
        'bedType',
        'type',
        'status',
        'image',
    ];
}
