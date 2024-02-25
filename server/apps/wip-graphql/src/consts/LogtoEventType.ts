import { enums } from "@tsed/schema";

export enum LogtoEventType {
  PostRegister = "PostRegister",
  PostSignIn = "PostSignIn",
  PostResetPassword = "PostResetPassword",
}

enums(LogtoEventType).label("LogtoEventType");
