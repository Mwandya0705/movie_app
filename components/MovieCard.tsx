import { View, Text, TouchableOpacity, Image } from 'react-native'
import React from 'react'
import { Link } from 'expo-router'
import { icons } from '@/constants/icons'

const MovieCard = ({id,poster_path,title,vote_average,release_date}:Movie) => {
  return (
    <View style={{ flex: 1, marginHorizontal: 4 }}>
      <Link href={`/movies/${id}`} asChild>
      <TouchableOpacity >
            <Image
                source={{
                    uri:poster_path
                        ?`https://image.tmdb.org/t/p/w500${poster_path}`
                        :'https://placehold.co/600x400/1a1a1a/ffffff.png'
                }}
                className=" w-32 h-48  px-1 rounded-lg"
                  resizeMode="cover"
            />
            <Text style={{
              color: 'white',
              fontSize: 12,
              fontWeight: 'bold',
              marginTop: 4,
            }}
            numberOfLines={1}>{title}</Text>
            <View className='flex-row items-center justify-start gap-x-1'>
                <Image source={icons.star} alt='star' className="w-3 h-3"
 />
                <Text className='text-xs text-white font-bold uppercase'>{Math.round(vote_average /2 )}</Text>

            </View>

            <View className='flex-row items-center justify-between'>
                <Text className='text-xs text-light-300 font-medium mt-1'>
                    {release_date?.split('-')[0]}
                </Text>
                {/* <Text className='text-xs font-medium text-light-300'>Movie</Text> */}
            </View>

        </TouchableOpacity>
        </Link>
    </View>
  )
}

export default MovieCard