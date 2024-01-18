import { startServer } from "@module/express-server";
import { config } from "dotenv";
import "reflect-metadata";
import { Server } from "./Server";

config();

startServer(Server, config);
