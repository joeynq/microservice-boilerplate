import { Member } from "@sdk/wip";
import { create } from "zustand";
import { devtools } from "zustand/middleware";
import { createSelectorHooks } from "auto-zustand-selectors-hook";

interface UserState {
  user: Member | undefined;
  saveUser: (user: Member) => void;
}

const store = create<UserState>()(
  devtools(
    (set) => ({
      user: undefined,
      saveUser: (user) => {
        set({ user });
      },
    }),
    {
      name: "UserStore",
    },
  ),
);

export const userStore = createSelectorHooks(store);
