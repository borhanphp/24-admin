import { useState, useEffect } from "react";
import { MdEditDocument } from "react-icons/md";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { toast } from "react-toastify";

// Image
import ProjectImage from "../image/profile-view.jpg";

// Child Components
import Input from "../ChildComponents/Input";
import SubHead from "../ChildComponents/SubHead";
import CompanyTitle from "../ChildComponents/CompanyTitle";
import Tab from "../ChildComponents/Tab";
import BrandButton from "../ChildComponents/BrandButton";
import Loading from "../ChildComponents/Loading";

// API Hooks
import { useSingleUser, useUpdateUser } from "../store/api/profileApi";

// Validation Schema
import { profileSchema } from "../Components/validation/profileValidation";

function Profile() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    watch,
  } = useForm({
    resolver: yupResolver(profileSchema),
  });

  const getSingleUser = useSingleUser();
  const {
    data: profileData,
    isLoading: isProfileLoading,
    error: profileError,
    refetch,
  } = useQuery({ queryKey: ["single-profile"], queryFn: getSingleUser });

  const profile = profileData?.user;
  const updateUser = useUpdateUser(profile?._id);

  useEffect(() => {
    reset({
      fullName: profile?.fullName || "",
      email: profile?.email || "",
      oldPassword: "",
      password: "",
      retypePassword: "",
    });
  }, [profileData, reset]);

  const [inputView, setInputView] = useState("");
  const nameValue = watch("email");

  const viewHandler = (field) => {
    refetch();
    reset();
    setInputView(field);
  };

  const [loading, setLoading] = useState(false);
  const mutation = useMutation({
    mutationFn: (data) => updateUser(data),
    onSuccess: () => {
      toast.success("Profile updated successfully");
      setLoading(false);
      reset();
      viewHandler("");
    },
    onError: (error) => {
      toast.error(error?.message || "Update failed");
      setLoading(false);
    },
  });

  const onSubmit = (formData) => {
    setLoading(true);
    if (formData.fullName === "") {
      setLoading(false);
      return toast.error("Full Name is Empty");
    }
    if (formData.email === "") {
      setLoading(false);
      return toast.error("Email is Empty");
    }
    if (formData.password !== formData.retypePassword) {
      setLoading(false);
      return toast.error("New Password and Re-type Not Match");
    }
    mutation.mutate({
      fullName: formData.fullName,
      email: formData.email,
      previousPassword: formData.oldPassword,
      password: formData.password,
    });
  };

  if (isProfileLoading) {
    return <Loading />;
  }

  return (
    <div className="my-5 pb-5">
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="container">
          <div className="row">
            <div className="col-sm-12 col-md-6">
              <div className="profile-view d-flex">
                <img className="img-fluid shadow" src={ProjectImage} alt="" />
                <div className="mt-3 ms-3">
                  <div className="profile-title d-flex align-items-center">
                    {inputView === "name" ? (
                      <Input
                        icon="title"
                        {...register("fullName")}
                        error={errors.fullName?.message}
                        type="text"
                        placeholder="Your Name Here"
                        label="Name"
                      />
                    ) : (
                      <>
                        <p className="mb-0">
                          {profile?.fullName || "Not Set Yet"}
                        </p>
                        <button
                          onClick={() => viewHandler("name")}
                          className="btn text-dark"
                        >
                          <MdEditDocument />
                        </button>
                      </>
                    )}
                  </div>
                  <small className="mb-0 h6 text-dark">
                    --- {profile?.role}
                  </small>
                  <div className="mt-4">
                    <CompanyTitle titles={[`${profile?.userStatus}`]} />
                  </div>
                </div>
              </div>
            </div>

            <div className="col-sm-12 col-md-6">
              <p className="joint mt-3 mb-0">
                Joining Date:{" "}
                <span>
                  {new Date(profile?.createdAt).toLocaleDateString("en-US", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </span>
              </p>
              <p className="joint mb-0">
                Last Update Date:{" "}
                <span>
                  {new Date(profile?.updatedAt).toLocaleDateString("en-US", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </span>
              </p>
            </div>
          </div>
        </div>

        <div className="container p-2">
          <div className="row mt-3">
            <div className="col-sm-12 col-md-6 col-xl-4 mb-3">
              <SubHead
                title="User Information"
                textClass="text-success fw-bold"
                class="border-bottom border-1 pb-1 mb-2"
              />

              {inputView === "email" ? (
                <Input
                  icon="title"
                  {...register("email")}
                  error={errors.email?.message}
                  type="text"
                  placeholder="admin@email.com"
                  label="Email"
                />
              ) : (
                <Tab
                  class="border-primary"
                  fontClass="f-13"
                  title={`Email - ${profile?.email}`}
                  onClick={() => viewHandler("email")}
                />
              )}

              {inputView === "password" ? (
                <>
                  <Input
                    icon="title"
                    {...register("oldPassword")}
                    error={errors.oldPassword?.message}
                    type="password"
                    placeholder="******"
                    label="Previous Password"
                  />
                  <Input
                    icon="title"
                    {...register("password")}
                    error={errors.password?.message}
                    type="password"
                    placeholder="******"
                    label="New Password"
                  />
                  <Input
                    icon="title"
                    {...register("retypePassword")}
                    error={errors.retypePassword?.message}
                    type="password"
                    placeholder="******"
                    label="Re-Type Password"
                  />
                </>
              ) : (
                <Tab
                  class="border-primary"
                  fontClass="f-13"
                  title="Password - ********"
                  onClick={() => viewHandler("password")}
                />
              )}

              {inputView && (
                <div className="d-flex mt-3">
                  <BrandButton
                    type="submit"
                    title={loading ? "Loading..." : "Save Changes"}
                    class="me-3"
                    // onClick={handleSubmit(onSubmit)}
                    // onClick={() => submitHandler()}
                  />
                  <BrandButton
                    type="button"
                    title="Cancel"
                    class="me-3"
                    onClick={() => viewHandler("")}
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}

export default Profile;
