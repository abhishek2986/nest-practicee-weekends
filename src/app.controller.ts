import { Controller, Get, Post, UseGuards } from '@nestjs/common';
import { AppService } from './app.service.js';
import { AuthGuard } from '@nestjs/passport';
import { Request } from '@nestjs/common';
import { AuthService } from './auth/authService.js';
import { RoleGuard } from './user/Roleguard.js';
@Controller()
export class AppController {
  constructor(private readonly authService: AuthService) {}
  @Get() getHello(): string {
    return 'Hello World!';
  }
  @UseGuards(AuthGuard('local'))
  @Post('login') 
  login(@Request() req: any) {
    return this.authService.generateToken(req.user);
  }
  @Get('/androideveloper')
  @UseGuards(AuthGuard('jwt'), new RoleGuard('androiddeveloper'))
  androiddeveloperdata(): string {
    return 'this is private data for android developer';
  }
  @Get('/webdeveloper')
  @UseGuards(AuthGuard('jwt'), new RoleGuard('webdeveloper'))
  webdeveloperdata(): string {
    return 'this is private data for web developer';
  }
  
}

