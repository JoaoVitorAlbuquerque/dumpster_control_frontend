import { Transition } from "@headlessui/react";
import logo from "../../assets/logo-urbanops.png";
import { Spinner } from "./Spinner";

interface LauchScreenProps {
  isLoading: boolean;
}

export function LauchScreen({ isLoading }: LauchScreenProps) {
  return (
    <Transition
      show={isLoading}
      enter="transition-opacity duration-75"
      enterFrom="opacity-0"
      enterTo="opacity-100"
      leave="transition-opacity duration-150"
      leaveFrom="opacity-100"
      leaveTo="opacity-0"
    >
      <div className="bg-white fixed top-0 left-0 w-full h-full grid place-items-center">
        <div className="flex flex-col items-center gap-4">
          <div className="flex items-center space-x-2">
            <img
              src={logo}
              alt="logo"
              className="-my-2 h-16 shrink-0 object-contain select-none md:-my-3 md:h-25"
            />

            <span className="text-4xl text-teal-600">UrbanOps</span>
          </div>

          <Spinner className="text-white fill-teal-700" />
        </div>
      </div>
    </Transition>
  );
}
