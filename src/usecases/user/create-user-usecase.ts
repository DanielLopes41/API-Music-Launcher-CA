import { UserRepository } from '../../repositories/user-repository'
import { AlreadyExistsUserError } from '../../errors/already-exists-user-error'
import { hash } from 'bcrypt'

const SALT_ROUNDS = 8

interface CreateUserProps {
  email: string
  password: string
}

export class CreateUserUseCase {
  constructor(private userRepository: UserRepository) {}

  async execute({ email, password }: CreateUserProps) {
    const existingUser = await this.userRepository.findByEmail(email)
    if (existingUser) {
      throw new AlreadyExistsUserError()
    }

    const passwordHash = await hash(password, SALT_ROUNDS)

    const user = await this.userRepository.create({
      email,
      password: passwordHash,
    })

    return user
  }
}
