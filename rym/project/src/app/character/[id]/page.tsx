'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { 
  ArrowLeft, 
  MapPin, 
  Heart, 
  User, 
  Calendar, 
  Globe, 
  Tv,
  ExternalLink,
  Loader2
} from 'lucide-react';
import { Character } from '@/types/Character';

interface Episode {
  id: number;
  name: string;
  air_date: string;
  episode: string;
  url: string;
}

const CharacterDetailPage = () => {
  const params = useParams();
  const router = useRouter();
  const [character, setCharacter] = useState<Character | null>(null);
  const [episodes, setEpisodes] = useState<Episode[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [episodesLoading, setEpisodesLoading] = useState(false);

  const characterId = params.id as string;

  useEffect(() => {
    const fetchCharacter = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const response = await fetch(`https://rickandmortyapi.com/api/character/${characterId}`);
        
        if (!response.ok) {
          throw new Error('Character not found');
        }
        
        const characterData: Character = await response.json();
        setCharacter(characterData);
        
        // Fetch episodes
        if (characterData.episode.length > 0) {
          setEpisodesLoading(true);
          const episodeIds = characterData.episode.map(url => url.split('/').pop()).join(',');
          const episodeResponse = await fetch(`https://rickandmortyapi.com/api/episode/${episodeIds}`);
          
          if (episodeResponse.ok) {
            const episodeData = await episodeResponse.json();
            setEpisodes(Array.isArray(episodeData) ? episodeData : [episodeData]);
          }
          setEpisodesLoading(false);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setLoading(false);
      }
    };

    if (characterId) {
      fetchCharacter();
    }
  }, [characterId]);

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'alive': return 'bg-green-500';
      case 'dead': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status.toLowerCase()) {
      case 'alive': return <Heart className="h-5 w-5" />;
      case 'dead': return <div className="h-5 w-5 bg-red-500 rounded-full" />;
      default: return <div className="h-5 w-5 bg-gray-500 rounded-full" />;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-400 via-blue-500 to-purple-600 
                      flex items-center justify-center">
        <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 flex items-center gap-4">
          <Loader2 className="h-8 w-8 animate-spin text-green-500" />
          <span className="text-lg font-medium text-gray-900">Loading character...</span>
        </div>
      </div>
    );
  }

  if (error || !character) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-400 via-blue-500 to-purple-600 
                      flex items-center justify-center">
        <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 text-center max-w-md">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Character Not Found</h2>
          <p className="text-gray-600 mb-6">{error || 'The character you are looking for does not exist.'}</p>
          <Link href="/">
            <button className="bg-green-500 hover:bg-green-600 text-white font-medium 
                             py-2 px-6 rounded-xl transition-colors duration-200 
                             flex items-center gap-2 mx-auto">
              <ArrowLeft className="h-4 w-4" />
              Back to Explorer
            </button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-400 via-blue-500 to-purple-600">
      {/* Header */}
      <header className="bg-white/10 backdrop-blur-md border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <Link href="/">
            <button className="flex items-center gap-2 text-white hover:text-green-200 
                             transition-colors duration-200 font-medium">
              <ArrowLeft className="h-5 w-5" />
              Back to Explorer
            </button>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl overflow-hidden">
          <div className="md:flex">
            {/* Character Image */}
            <div className="md:w-1/2 lg:w-2/5">
              <div className="relative h-96 md:h-full">
                <Image
                  src={character.image}
                  alt={character.name}
                  fill
                  className="object-cover"
                  priority
                />
                <div className="absolute top-4 right-4">
                  <div className={`${getStatusColor(character.status)} p-3 rounded-full text-white shadow-lg`}>
                    {getStatusIcon(character.status)}
                  </div>
                </div>
              </div>
            </div>

            {/* Character Details */}
            <div className="md:w-1/2 lg:w-3/5 p-8">
              <div className="mb-6">
                <h1 className="text-4xl font-bold text-gray-900 mb-2">{character.name}</h1>
                <div className="flex items-center gap-3 text-lg">
                  <div className={`w-4 h-4 rounded-full ${getStatusColor(character.status)}`} />
                  <span className="font-semibold text-gray-700">{character.status}</span>
                  <span className="text-gray-400">•</span>
                  <span className="text-gray-600">{character.species}</span>
                </div>
              </div>

              {/* Character Info Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <User className="h-5 w-5 text-gray-400 mt-1" />
                    <div>
                      <p className="font-medium text-gray-900">Gender</p>
                      <p className="text-gray-600">{character.gender}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Globe className="h-5 w-5 text-gray-400 mt-1" />
                    <div>
                      <p className="font-medium text-gray-900">Origin</p>
                      <p className="text-gray-600">{character.origin.name}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-gray-400 mt-1" />
                    <div>
                      <p className="font-medium text-gray-900">Last Known Location</p>
                      <p className="text-gray-600">{character.location.name}</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  {character.type && (
                    <div className="flex items-start gap-3">
                      <ExternalLink className="h-5 w-5 text-gray-400 mt-1" />
                      <div>
                        <p className="font-medium text-gray-900">Type</p>
                        <p className="text-gray-600">{character.type}</p>
                      </div>
                    </div>
                  )}

                  <div className="flex items-start gap-3">
                    <Tv className="h-5 w-5 text-gray-400 mt-1" />
                    <div>
                      <p className="font-medium text-gray-900">Episodes</p>
                      <p className="text-gray-600">{character.episode.length} episodes</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Calendar className="h-5 w-5 text-gray-400 mt-1" />
                    <div>
                      <p className="font-medium text-gray-900">Created</p>
                      <p className="text-gray-600">
                        {new Date(character.created).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Episodes Section */}
          <div className="border-t border-gray-200 p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <Tv className="h-6 w-6 text-green-500" />
              Episodes ({character.episode.length})
            </h2>

            {episodesLoading ? (
              <div className="flex items-center justify-center py-8">
                <Loader2 className="h-8 w-8 animate-spin text-green-500" />
                <span className="ml-2 text-gray-600">Loading episodes...</span>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {episodes.map((episode) => (
                  <div key={episode.id} 
                       className="bg-gray-50 rounded-xl p-4 hover:bg-gray-100 
                                  transition-colors duration-200 border border-gray-200">
                    <h3 className="font-semibold text-gray-900 mb-1">{episode.name}</h3>
                    <p className="text-sm text-gray-600 mb-2">{episode.episode}</p>
                    <p className="text-xs text-gray-500">{episode.air_date}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default CharacterDetailPage;