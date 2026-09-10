import { CanActivate, ExecutionContext } from '@nestjs/common';
export class RoleGuard implements CanActivate {
  private rolepassed: string;
  constructor(rolepassed: string) {
    this.rolepassed = rolepassed;
  }
  canActivate(context: ExecutionContext): boolean {
    const ctx = context.switchToHttp();
    const request = ctx.getRequest();
    const user = request.user;
    return this.rolepassed === user.role;
  }
}
