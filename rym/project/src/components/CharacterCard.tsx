'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { MapPin, Heart, User, Eye } from 'lucide-react';
import { Character } from '@/types/Character';

interface CharacterCardProps {
  character: Character;
}

const CharacterCard: React.FC<CharacterCardProps> = ({ character }) => {
  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'alive': return 'bg-green-500';
      case 'dead': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status.toLowerCase()) {
      case 'alive': return <Heart className="h-4 w-4" />;
      case 'dead': return <div className="h-4 w-4 bg-red-500 rounded-full" />;
      default: return <div className="h-4 w-4 bg-gray-500 rounded-full" />;
    }
  };

  return (
    <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg hover:shadow-xl 
                    transition-all duration-300 hover:scale-105 overflow-hidden group relative">
      <div className="relative">
        <Image
          src={character.image}
          alt={character.name}
          width={300}
          height={300}
          className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
          priority={false}
        />
        <div className="absolute top-4 right-4 flex items-center gap-2">
          <div className={`${getStatusColor(character.status)} p-2 rounded-full text-white shadow-lg`}>
            {getStatusIcon(character.status)}
          </div>
        </div>
        
        {/* View Details Overlay */}
        <Link href={`/character/${character.id}`}>
          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 
                          transition-opacity duration-300 flex items-center justify-center">
            <div className="bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full 
                            flex items-center gap-2 text-gray-900 font-medium
                            transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
              <Eye className="h-4 w-4" />
              View Details
            </div>
          </div>
        </Link>
      </div>
      
      <div className="p-6">
        <Link href={`/character/${character.id}`}>
          <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2 hover:text-green-600 
                         transition-colors duration-200 cursor-pointer">
            {character.name}
          </h3>
        </Link>
        
        <div className="space-y-2 text-sm text-gray-600">
          <div className="flex items-center gap-2">
            <div className={`w-3 h-3 rounded-full ${getStatusColor(character.status)}`} />
            <span className="font-medium">{character.status}</span>
            <span>•</span>
            <span>{character.species}</span>
          </div>
          
          <div className="flex items-center gap-2">
            <User className="h-4 w-4 text-gray-400" />
            <span>{character.gender}</span>
          </div>
          
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-gray-400" />
            <span className="truncate">{character.location.name}</span>
          </div>
          
          {character.type && (
            <div className="bg-purple-100 text-purple-800 px-2 py-1 rounded-full text-xs font-medium">
              {character.type}
            </div>
          )}
        </div>
        
        <div className="mt-4 pt-4 border-t border-gray-200">
          <div className="text-xs text-gray-500">
            <span className="font-medium">Origin:</span> {character.origin.name}
          </div>
          <div className="text-xs text-gray-500 mt-1">
            <span className="font-medium">Episodes:</span> {character.episode.length}
          </div>
        </div>
        
        <Link href={`/character/${character.id}`}>
          <button className="w-full mt-4 bg-green-500 hover:bg-green-600 text-white font-medium 
                           py-2 px-4 rounded-xl transition-colors duration-200 
                           flex items-center justify-center gap-2">
            <Eye className="h-4 w-4" />
            View Details
          </button>
        </Link>
      </div>
    </div>
  );
};

export default CharacterCard;