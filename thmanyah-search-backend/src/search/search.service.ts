import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import axios from 'axios';

@Injectable()
export class SearchService {
  constructor(private prisma: PrismaService) {}

  async searchAndSave(term: string) {
    
    const response = await axios.get(`https://itunes.apple.com/search?term=${term}&limit=20`);
    const results = response.data.results;

    for (const item of results) {
      
        if (item.trackId){
        await this.prisma.media.create({
          data: {
            trackId: item.trackId,
            title: item.trackName || 'No Title',
            artist: item.artistName || 'Unknown Artist',
            artworkUrl: item.artworkUrl100 || '',
            previewUrl: item.previewUrl || '',
            kind: item.kind || 'media',
          },
        }).catch(() => {});
      } 
    }

    return this.prisma.media.findMany({
      where: {
        title: {contains: term, mode: 'insensitive'},
      },
    });
  }
}