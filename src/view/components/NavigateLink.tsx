import { Link } from "react-router-dom";
import { cn } from "../../app/utils/cn";

interface NavigateLinkProps {
  icon?: React.ReactNode;
  linkTo: string;
  children: string;
  isActive?: boolean;
  onClick?: () => void;
}

export function NavigateLink({
  icon,
  linkTo,
  children,
  isActive = false,
  onClick,
}: NavigateLinkProps) {
  return (
    <div
      className={cn(
        "flex items-center gap-1 p-2 rounded-md text-lg transition-all",
        // A rota ativa fica com o mesmo visual do hover.
        isActive
          ? "bg-teal-500 text-white"
          : "text-teal-600 hover:bg-teal-500 hover:text-white",
      )}
    >
      {icon}

      <Link
        to={linkTo}
        className={cn(!isActive && "hover:underline")}
        onClick={onClick}
        aria-current={isActive ? "page" : undefined}
      >
        {children}
      </Link>
    </div>
  );
}
