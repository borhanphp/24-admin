import { useState, useEffect } from "react";
import { yupResolver } from "@hookform/resolvers/yup";
import { useMutation, useQuery } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { useForm, Controller } from "react-hook-form";
// child
import Input from "../../ChildComponents/Input";
import BrandButton from "../../ChildComponents/BrandButton";
import Select from "../../ChildComponents/Select";

// validationSchema
import { repoterschema } from "../validation/reportersValidation";
import { useGetlocation } from "../../store/api/locationApi";

// api
import { useRegister, useUpdateUser } from "../../store/api/authApi";
import { useGetRole } from "../../store/api/roleApi";
import ImageUpload from "../../ChildComponents/ImageUpload";
// import SelectOption from "../../ChildComponents/Select";

function RoleForm({ data, editId, onSuccessCreated }) {
  // get role start
  const updateUser = useUpdateUser(editId?._id || null);
  const createRegister = useRegister();
  const getRole = useGetRole();
  const {
    data: roleData,
    isLoading: isRoleLoading,
    error: roleError,
  } = useQuery({ queryKey: "role", queryFn: getRole });

  const transformedRole = roleData?.role?.map((role) => ({
    label: role.name,
    value: role._id,
  }));
  // get Country - Division - District - Sub-District -  start
  const getLocation = useGetlocation();
  const {
    data: locationData,
    isLoading: isLocationLoading,
    error: locationError,
  } = useQuery({ queryKey: "location", queryFn: getLocation });

  const transformedDivistion = locationData?.division?.map((i) => ({
    label: i.name,
    value: i._id,
  }));
  const transformedDistrict = locationData?.district?.map((i) => ({
    label: i.name,
    value: i._id,
  }));
  const transformedSubDistrict = locationData?.upazila?.map((i) => ({
    label: i.name,
    value: i._id,
  }));

  // +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
  // init
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
    reset,
    watch,
  } = useForm({
    resolver: yupResolver(repoterschema),
  });

  useEffect(() => {
    if (editId && locationData) {
      const selectedDivision = transformedDivistion?.find(
        (item) => item.value === editId.division
      );
      const selectedDistrict = transformedDistrict?.find(
        (item) => item.value === editId.district
      );
      const selectedSubDistrict = transformedSubDistrict?.find(
        (item) => item.value === editId.subDistrict
      );
      const selectedRole = transformedRole?.find(
        (item) => item.value === editId.role?._id
      );

      reset({
        fullName: editId.fullName ?? "",
        email: editId.email ?? "",
        division: selectedDivision || null,
        district: selectedDistrict || null,
        subDistrict: selectedSubDistrict || null,
        role: selectedRole || null,
        password: "",
        image: "",
      });

      setEdited(true);
    }
  }, [editId, locationData, reset]);

  const [loading, setLoading] = useState(false);
  const [edited, setEdited] = useState(editId ? true : false);

  const mutation = useMutation({
    mutationFn: (data) => {
      return editId ? updateUser(data) : createRegister(data);
    },
    onSuccess: (data) => {
      setLoading(false);
      toast.success("Creatred Successfuly");
      reset();
      onSuccessCreated(1);
    },
    onError: (error) => {
      toast.error(error.message);
      setLoading(false);
    },
  });

  const onSubmit = (formData) => {
    setLoading(true);
    try {
      const data = new FormData();
      data.append("fullName", formData.fullName);
      data.append("role", formData.role?.value);
      data.append("division", formData.division?.value);
      data.append("district", formData.district?.value);
      data.append("subDistrict", formData.subDistrict?.value);
      data.append("email", formData.email);
      data.append("password", formData.password);
      if (formData.image) {
        data.append("image", formData.image);
      }
      mutation.mutate(data);
    } catch (error) {
      setLoading(false);
      console.error("Caught error in handleSubmit:", error);
      toast.error("Form submission failed: " + error.message);
    }
  };

  return (
    <div className="container-fluid">
      <form onSubmit={handleSubmit(onSubmit)} action="">
        <div className="row">
          <div className="col-sm-9">
            <div className="row">
              <div className="col-sm-4">
                <Input
                  icon="title"
                  {...register("fullName")}
                  error={errors.name?.message}
                  type="text"
                  placeholder={"Mr. Rohim"}
                  label="Full Name"
                />
              </div>
              <div className="col-sm-4">
                <Controller
                  name="role"
                  control={control}
                  render={({ field }) => (
                    <Select
                      {...field}
                      isClearable
                      options={transformedRole}
                      placeholder="Select a Role"
                      label="Select a Role"
                    />
                  )}
                />
              </div>
              <div className="col-sm-4">
                <Controller
                  name="division"
                  control={control}
                  render={({ field }) => (
                    <Select
                      {...field}
                      isClearable
                      options={transformedDivistion}
                      placeholder="Select a Division"
                      label="Select a Division"
                    />
                  )}
                />
              </div>
              <div className="col-sm-4">
                <Controller
                  name="district"
                  control={control}
                  render={({ field }) => (
                    <Select
                      {...field}
                      isClearable
                      options={transformedDistrict}
                      placeholder="Select a District"
                      label="Select a District"
                    />
                  )}
                />
              </div>
              <div className="col-sm-4">
                <Controller
                  name="subDistrict"
                  control={control}
                  render={({ field }) => (
                    <Select
                      {...field}
                      isClearable
                      options={transformedSubDistrict}
                      placeholder="Select a Upazila"
                      label="Select a Upazila"
                    />
                  )}
                />
              </div>

              <div className="col-sm-4"></div>
              <div className="col-sm-4">
                <Input
                  icon="title"
                  {...register("email")}
                  error={errors.name?.message}
                  type="text"
                  placeholder={"admin@admin.com"}
                  label="Email"
                />
              </div>
              <div className="col-sm-4">
                <Input
                  icon="title"
                  {...register("password")}
                  error={errors.name?.message}
                  type="text"
                  placeholder={`*********`}
                  label="Password"
                />
              </div>
              <div className="col-sm-12">
                <BrandButton
                  type="submit"
                  // title={`${!loading ? "Login" : "Loading...."}`}
                  title={`Save Change`}
                  className="my-5"
                />
              </div>
            </div>
          </div>
          <div className="col-sm-3">
            <Controller
              name="image"
              control={control}
              defaultValue={null}
              render={({ field }) => (
                <ImageUpload
                  label="Profile Image"
                  name="image"
                  value={field.value}
                  onChange={field.onChange}
                />
              )}
            />
          </div>
        </div>
      </form>
    </div>
  );
}

export default RoleForm;
