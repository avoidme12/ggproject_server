import {Body, Controller, Get, Param, Post} from '@nestjs/common';
import {PrismaService} from "./prisma.service";
import {User as UserModel, Prisma} from "../generated/prisma/client";
import 'dotenv/config'

@Controller()
export class AppController {
  constructor(private readonly prismaService: PrismaService) {}

  @Get('post/:id')
  async getUserById(@Param('id') id: string): Promise<UserModel> {
    return this.prismaService.user.findUnique({ where: { id: id } });
  }

  @Post('signup')
  async signupUser(
      @Body() userData: {
        name?: string;
        email: string;
        posts?: Prisma.UserCreateInput[];
      },
  ): Promise<UserModel> {
    return this.prismaService.user.create({
      data: {
        steamId: "test3",
        username: "loh121212",
        hwid: "hwid11111",
        ip: "122.255.229.10 add user bl",
      },
    });
  }

}
