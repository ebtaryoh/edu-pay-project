import { useNavigate, useSearchParams } from "react-router-dom";
import CenteredStatusLayout from "../../components/layout/CenteredStatusLayout";
import Button from "../../components/ui/Button";
import img from "../../assets/auth/Registration Successful.png";

export default function RegisterSuccess() {
  const nav = useNavigate();
  const [params] = useSearchParams();

  const role = params.get("role"); // "admin" | "student"

  function handleGetStarted() {
    if (role === "admin") {
      nav("/admin/login");
    } else {
      nav("/login/student");
    }
  }

  return (
    <CenteredStatusLayout imageSrc={img}>
      <div className="max-w-lg mx-auto mt-6">
        <Button onClick={handleGetStarted}>
          Get Started
        </Button>
      </div>
    </CenteredStatusLayout>
  );
}