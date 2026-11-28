
import DoctorApplyForm from "@/components/form/dotor-apply-form";
import Logo from "@/components/ui/logo";
import img from "@/app/assests/img/authentication/doctor.jpg";
import Image from "next/image";

export default function ApplyPage() {
  return (
    <div className="grid min-h-screen lg:grid-cols-3">

      {/* Left Side - Application Form */}
      <div className="col-span-2 flex flex-col gap-6 p-6 md:p-10">

        

        {/* Form */}
        <div className="flex flex-1 items-center justify-center">
          <div className="w-full max-w-xl">
            <DoctorApplyForm />
          </div>
        </div>

      </div>

      {/* Right Side - Doctor Image */}
      <div className="relative hidden min-h-screen overflow-hidden bg-muted lg:block">
        <Image
          src={img}
          alt="Doctor"
          fill
          priority
          sizes="33vw"
          className="object-cover"
        />

        {/* Optional Overlay */}
        <div className="absolute inset-0 bg-black/10" />
      </div>

    </div>
  );
}
