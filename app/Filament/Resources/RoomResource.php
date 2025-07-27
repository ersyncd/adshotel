<?php

namespace App\Filament\Resources;

use App\Filament\Resources\RoomResource\Pages;
use App\Filament\Resources\RoomResource\RelationManagers;
use App\Models\Room;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Table;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\SoftDeletingScope;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Textarea;
use Filament\Forms\Components\Select;
use Filament\Forms\Components\FileUpload;

class RoomResource extends Resource
{
    protected static ?string $model = Room::class;

    protected static ?string $navigationIcon = 'heroicon-o-building-office';

    public static function form(Form $form): Form
    {
        return $form
            ->schema([
                TextInput::make('name')
                    ->required()
                    ->maxLength(255),
                TextInput::make('slug')
                    ->required()
                    ->unique(ignoreRecord: true)
                    ->dehydrateStateUsing(function ($state, $get) {
                        $name = $get('name');
                        $type = $get('type');
                        $bedType = $get('bedType');
                        if (empty($name) || empty($type) || empty($bedType)) {
                            return $state;
                        }
                        $slug = strtolower(
                            preg_replace('/[^a-z0-9]+/', '-', "{$name}-{$type}-{$bedType}")
                        );
                        return trim($slug, '-');
                    })
                    ->placeholder('(Optional): Automatic fill if empty')
                    ->maxLength(255)
                    ->nullable(),
                Textarea::make('description')
                    ->maxLength(1000),
                TextInput::make('price')
                    ->required()
                    ->numeric(),
                TextInput::make('size')
                    ->required()
                    ->numeric(),
                TextInput::make('capacity')
                    ->required()
                    ->numeric()
                    ->default(2),
                TextInput::make('services')
                    ->label('Services')
                    ->dehydrateStateUsing(function (mixed $state): ?array {
                        if (empty($state)) return null;

                        if (is_array($state)) {
                            return array_values(array_filter(array_map('trim', $state)));
                        }

                        $items = array_filter(array_map('trim', preg_split('/\s*,\s*/', $state)));

                        return array_values($items);
                    })
                    ->nullable(),
                Select::make('bedType')
                    ->options([
                        'king' => 'King',
                        'queen' => 'Queen',
                    ])
                    ->required()
                    ->default('queen'),
                Select::make('type')
                    ->options([
                        'standard' => 'Standard',
                        'deluxe' => 'Deluxe',
                        'suite' => 'Suite',
                    ])
                    ->required()
                    ->default('standard'),
                Select::make('status')
                    ->options([
                        'available' => 'Available',
                        'unavailable' => 'Unavailable',
                        'maintenance' => 'Maintenance',
                    ])
                    ->required()
                    ->default('available'),
                FileUpload::make('image')
                    ->acceptedFileTypes(['image/webp', 'image/avif'])
                    ->disk('public')
                    ->directory('images/rooms')
                    ->maxSize(1024)
                    ->image()
                    ->nullable()
            ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->columns([
                Tables\Columns\TextColumn::make('name')
                    ->sortable()
                    ->searchable(),
                Tables\Columns\TextColumn::make('type'),
                Tables\Columns\TextColumn::make('status')
                    ->formatStateUsing(fn($state) => ucfirst($state))
                    ->badge()
                    ->color(fn($state) => match ($state) {
                        'available' => 'success',
                        'unavailable' => 'danger',
                        'maintenance' => 'warning',
                        default => 'secondary',
                    }),
                Tables\Columns\TextColumn::make('price')
                    ->formatStateUsing(fn($state) => 'Rp ' . number_format($state, 2, ',', '.')),
            ])
            ->defaultSort('updated_at', 'desc')
            ->filters([
                //
            ])
            ->actions([
                Tables\Actions\EditAction::make(),
            ])
            ->bulkActions([
                Tables\Actions\BulkActionGroup::make([
                    Tables\Actions\DeleteBulkAction::make(),
                ]),
            ]);
    }

    public static function getRelations(): array
    {
        return [
            //
        ];
    }

    public static function getPages(): array
    {
        return [
            'index' => Pages\ListRooms::route('/'),
            'create' => Pages\CreateRoom::route('/create'),
            'edit' => Pages\EditRoom::route('/{record}/edit'),
        ];
    }
}
