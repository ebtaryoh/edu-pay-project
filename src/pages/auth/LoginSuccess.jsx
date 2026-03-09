import { useSearchParams } from "react-router-dom";
import CenteredStatusLayout from "../../components/layout/CenteredStatusLayout";
import useCountdownRedirect from "../../hooks/useCountdownRedirect";
import img from "../../assets/auth/Login Successful.png";

export default function LoginSuccess() {
  const [params] = useSearchParams();
  const role = params.get("role");

  const redirectPath =
    role === "admin" ? "/admin/dashboard" : "/dashboard";

  const count = useCountdownRedirect(3, redirectPath);

  return (
    <CenteredStatusLayout imageSrc={img}>
      <p className="text-[#8E8EA8] text-sm mt-3">
        Redirecting to dashboard in {count}s...
      </p>
    </CenteredStatusLayout>
  );
}