import "dotenv/config";
import fastify from "fastify";
import {
  validatorCompiler,
  serializerCompiler,
  type ZodTypeProvider,
  jsonSchemaTransform,
} from "fastify-type-provider-zod";
import { fastifySwagger } from "@fastify/swagger";
import { fastifySwaggerUi } from "@fastify/swagger-ui";
import cors from "@fastify/cors";
import jwt from "./plugins/jwt.ts";
import fastifyHelmet from "@fastify/helmet";
import {AppError} from "./shared/errors/app-error.ts"
import cookie from "./plugins/cookie.ts";
import type { FastifyRequest, FastifyReply } from "fastify";
import { createAuthControllers } from "./containers/auth.container.ts";
import { authRoutes } from "./routes/auth/index.ts";
import { db } from "./db/index.ts";
import { ProfileService } from "./services/dashboard/profile/profile.service.ts";
import { ProfileController } from "./controllers/dashboard/profile/profile.controller.ts";
import { profileRepository } from "./repository/dashboard/profile/profile.repositorie.ts";
import {UpdatePasswordService} from "./services/dashboard/profile/updatePassword.service.ts"
import {UpdatePasswordController} from "./controllers/dashboard/profile/updatePassword.controller.ts"
import {UpdatePassword} from "./routes/dashboard/profile/updatePasswordProfile.ts"
import { GetProfile } from "./routes/dashboard/profile/getProfile.ts";
const ProfileRepository = new profileRepository(db)
const profileService = new ProfileService(ProfileRepository)
const profileController = new ProfileController(profileService)
const updatePasswordService= new UpdatePasswordService(ProfileRepository)
const updatePasswordController= new UpdatePasswordController(updatePasswordService)

const server = fastify({
  logger: true,
}).withTypeProvider<ZodTypeProvider>();

server.register(fastifyHelmet)

server.register(fastifySwagger, {
  openapi: {
    info: {
      title: "FutVila-Kiaxi API",
      version: "1.0.0",
    },
  },
  transform: jsonSchemaTransform,
});

server.register(fastifySwaggerUi, {
  routePrefix: "/vila-kiaxi/api-docs",
});

server.register(cors, {
  origin: process.env.FRONTEND_URL,
  credentials: true,
});

server.register(cookie);
server.register(jwt);


server.setValidatorCompiler(validatorCompiler);
server.setSerializerCompiler(serializerCompiler);

const controllers = createAuthControllers(server)

server.register(authRoutes, {
  prefix: "/auth",
  controllers,
})

server.register(GetProfile, {
  prefix: "/dashboard/profile",
  controller: profileController,
})

server.register(UpdatePassword, {
  prefix: "/dashboard/profile",
  controller: updatePasswordController,
})

server.decorate(
  "authenticated",
  async function (request: FastifyRequest, reply: FastifyReply) {
    try {
      await request.jwtVerify();
    } catch {
      return reply.status(401).send({ error: "Token inválido ou expirado" });
    }
  },
);

server.decorate(
  "isAdmin",

  async function (request: FastifyRequest, reply: FastifyReply) {
    if (request.user.role !== "ADMIN") {
      return reply.status(403).send({
        message: "forbiden",
      });
    }
  },
);

server.setErrorHandler((error,request,reply)=>{
  if(error instanceof AppError){
    return reply.status(error.statusCode).send({message:error.message})
  }

  request.log.error(error)
  const statusCode =
    error instanceof Error &&
    "statusCode" in error &&
    typeof error.statusCode === "number"
      ? error.statusCode
      : 500
  const errorMessage =
    error instanceof Error ? error.message : "Erro interno do servidor"

  return reply.status(statusCode).send({
    message: statusCode >= 500 ? "Erro interno do servidor" : errorMessage,
  })
})

export { server };
