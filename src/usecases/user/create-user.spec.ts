import { describe, it, expect } from 'vitest'
import { CreateUserUseCase } from './create-user-usecase'
import { UserRepository } from '../../repositories/user-repository'
import { AlreadyExistsUserError } from '../../errors/already-exists-user-error'
import { Prisma, User } from '../../../generated/prisma'

class InMemoryUserRepository implements UserRepository {
  public items: User[] = []

  async findByEmail(email: string): Promise<User | null> {
    return this.items.find((user) => user.email === email) ?? null
  }

  async findById(id: string): Promise<User | null> {
    return this.items.find((user) => user.id === id) ?? null
  }

  async create(data: Prisma.UserCreateInput): Promise<User> {
    const user: User = {
      id: data.id ?? `user-${this.items.length + 1}`,
      email: data.email,
      password: data.password,
    }
    this.items.push(user)
    return user
  }
}

describe('CreateUserUseCase', () => {
  it('should create a user with hashed password', async () => {
    const repository = new InMemoryUserRepository()
    const useCase = new CreateUserUseCase(repository)

    const user = await useCase.execute({
      email: 'dev@example.com',
      password: 'Password123',
    })

    expect(user.email).toBe('dev@example.com')
    expect(user.password).not.toBe('Password123')
  })

  it('should throw AlreadyExistsUserError when email is already registered', async () => {
    const repository = new InMemoryUserRepository()
    const useCase = new CreateUserUseCase(repository)

    await useCase.execute({
      email: 'dev@example.com',
      password: 'Password123',
    })

    await expect(
      useCase.execute({
        email: 'dev@example.com',
        password: 'Password123',
      }),
    ).rejects.toBeInstanceOf(AlreadyExistsUserError)
  })
})
