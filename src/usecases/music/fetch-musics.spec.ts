import { describe, it, expect } from 'vitest'
import { FetchAllMusicsUseCase } from './fetch-musics-usecase'
import { MusicRepository } from '../../repositories/music-repository'
import { Music, Prisma } from '../../../generated/prisma'

class InMemoryMusicRepository implements MusicRepository {
  public items: Music[] = []

  async fetchAllMusics(): Promise<Music[]> {
    return this.items
  }

  async fetchByUserId(): Promise<Music[]> {
    return []
  }

  async findById(id: string): Promise<Music | null> {
    return this.items.find((item) => item.id === id) ?? null
  }

  async findByCloudinaryUrl(url: string): Promise<Music | null> {
    return this.items.find((item) => item.cloudinaryUrl === url) ?? null
  }

  async create(data: Prisma.MusicCreateInput): Promise<Music> {
    const music: Music = {
      id: data.id ?? 'music-1',
      title: data.title,
      thumbnailUrl: data.thumbnailUrl,
      cloudinaryUrl: data.cloudinaryUrl,
    }
    this.items.push(music)
    return music
  }

  async delete({ musicId }: { musicId: string; userId: string }): Promise<void> {
    this.items = this.items.filter((item) => item.id !== musicId)
  }
}

describe('FetchAllMusicsUseCase', () => {
  it('should return all registered musics', async () => {
    const repository = new InMemoryMusicRepository()
    await repository.create({
      id: 'music-1',
      title: 'Track 1',
      thumbnailUrl: 'https://example.com/thumb.jpg',
      cloudinaryUrl: 'https://example.com/track.mp3',
    })

    const useCase = new FetchAllMusicsUseCase(repository)
    const musics = await useCase.execute()

    expect(musics).toHaveLength(1)
    expect(musics[0].title).toBe('Track 1')
  })
})
