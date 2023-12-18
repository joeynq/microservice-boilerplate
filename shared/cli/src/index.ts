#!/usr/bin/env node -r ts-node/register
import "reflect-metadata";
import { program } from "./program";

program.parse(process.argv);
