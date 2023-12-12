import { Controller } from "@tsed/di";
import { Get } from "@tsed/common";

@Controller("/")
export class HomeController {
  @Get("/")
  get() {
    return {};
  }
}
