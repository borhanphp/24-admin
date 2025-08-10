import { useState, useEffect } from "react";
import { yupResolver } from "@hookform/resolvers/yup";
import { useMutation, useQuery } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { useForm, Controller } from "react-hook-form";
import ReactQuill from "react-quill";
import Label from "../../ChildComponents/Label";
// child
import Input from "../../ChildComponents/Input";
import BrandButton from "../../ChildComponents/BrandButton";
import ImageUpload from "../../ChildComponents/ImageUpload";
import Select from "../../ChildComponents/Select";

// validationSchema
import { Rolechema } from "../validation/roleValidation";

// api

import { useCreateInfo, useGetInfo } from "../../store/api/foooterApi";

function Form({ data, editId, onSuccessCreated }) {
  const createInfo = useCreateInfo(editId?._id);

  // init
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    control,
    watch,
  } = useForm({
    resolver: yupResolver(Rolechema),
  });

  useEffect(() => {
    if (editId) {
      reset({
        details: editId.details || "",
      });
      setEdited(true);
    } else {
      reset({
        details: "",
      });
      setEdited(false);
    }
  }, [editId, reset]);

  const [loading, setLoading] = useState(false);
  const [edited, setEdited] = useState(editId ? true : false);

  const mutation = useMutation({
    mutationFn: (data) => {
      return createInfo(data);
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

  const onSubmit = async (formData) => {
    setLoading(true);
    try {
      const data = {
        details: formData.details, // ✅ Send as plain JSON
      };

      mutation.mutate(data);
    } catch (error) {
      toast.error("Something went wrong.");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)} action="">
        <div className="row">
          <div className="col-sm-9">
            <div className="row">
              <div className="col-sm-12">
                <p className="brand-text border-bottom border-primary my-4">
                  Footer Infomation
                </p>
              </div>
              {/* meta Description */}
              <div className="col-sm-6">
                <Label className="mt-3" label={`Discription `} />
                <Controller
                  name="details"
                  control={control}
                  defaultValue=""
                  render={({ field }) => (
                    <ReactQuill
                      {...field}
                      theme="snow"
                      className="bg-white"
                      onChange={(content) => field.onChange(content)}
                    />
                  )}
                />
              </div>

              <BrandButton
                type="submit"
                // title={`${!loading ? "Login" : "Loading...."}`}
                title={`Save Change`}
                className="my-5"
              />
            </div>
          </div>
          <div className="col-sm-3"></div>
        </div>
      </form>
    </div>
  );
}

export default Form;
