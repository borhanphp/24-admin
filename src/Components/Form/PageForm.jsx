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

import { useCreatePage, useUpdatePage } from "../../store/api/pageApi";

function Form({ data, editId, onSuccessCreated }) {
  const createPage = useCreatePage({});
  const updatePage = useUpdatePage(editId?.slug || {});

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
        title: editId.title || "",
        slug: editId.slug || "",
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
      return editId ? updatePage(data) : createPage(data);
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
        title: formData.title,
        slug: formData.slug,
        details: formData.details,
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
              {/* title */}
              <div className="col-sm-4">
                <Input
                  icon="title"
                  {...register("title")}
                  error={errors.name?.message}
                  type="text"
                  placeholder={`ex: Privacy Policy`}
                  label="Page Title"
                />
              </div>
              {/* slug */}
              <div className="col-sm-4">
                <Input
                  icon="title"
                  {...register("slug")}
                  error={errors.name?.message}
                  type="text"
                  placeholder={`ex: privacy `}
                  label="Topic Slug"
                />
              </div>
              {/*  Description */}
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
