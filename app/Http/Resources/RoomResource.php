<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class RoomResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'name' => $this->name,
            'slug' => $this->slug,
            'description' => $this->description,
            'price' => $this->price,
            'size' => $this->size,
            'capacity' => $this->capacity,
            'services' => $this->services,
            'bedType' => $this->bedType,
            'type' => $this->type,
            'status' => $this->status,
            'image' => $this->image,
        ];
    }
}
