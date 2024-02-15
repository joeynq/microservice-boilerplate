import { AnyClass } from "@shared/utils";

export const useControllers = (
  name: string,
  controllers: Record<string, AnyClass>,
): Partial<TsED.Configuration> => {
  return {
    mount: {
      [`/${name}`]: Object.values(controllers),
    },
  };
};
