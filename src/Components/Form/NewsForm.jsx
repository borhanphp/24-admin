import { useState, useEffect } from "react";
import { yupResolver } from "@hookform/resolvers/yup";
import { useMutation, useQuery } from "@tanstack/react-query";
import { toast } from "react-toastify";
import ReactQuill from "react-quill";
import { useForm, Controller } from "react-hook-form";
// import QuillEditor from "../../ChildComponents/RichTextEditor";
import QuillEditor from "../../ChildComponents/QuillEditor";
import Checkbox from "../../ChildComponents/Checkbox";

// child
import Input from "../../ChildComponents/Input";
import BrandButton from "../../ChildComponents/BrandButton";
import Select from "../../ChildComponents/Select";
import Label from "../../ChildComponents/Label";

// validationSchema
import { newsSchema } from "../validation/newsValidation";
import { useGetlocation } from "../../store/api/locationApi";
import { useGetCategory } from "../../store/api/categoryApi";
import { useGetTopic } from "../../store/api/topicApi";

// api
import { useRegister } from "../../store/api/authApi";
import { useGetUser } from "../../store/api/authApi";
import { useCreateNews, useUpdateNews } from "../../store/api/newsApi";
import ImageUpload from "../../ChildComponents/ImageUpload";
import BoxBG from "../../ChildComponents/BoxBG";

const IMAGE_URL = process.env.REACT_APP_IMAGE_URL;

function RoleForm({ data, editId, onSuccessCreated }) {
  const [quillKey, setQuillKey] = useState(0);

  const [content, setContent] = useState("");

  // get role start
  const createRegister = useRegister();
  const getUser = useGetUser();
  const {
    data: userData,
    isLoading: isUserLoading,
    error: UserError,
  } = useQuery({ queryKey: "users", queryFn: getUser });

  const transformedUser = userData?.user?.map((user) => ({
    label: user.fullName,
    value: user._id,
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
    myId: i.id,
  }));
  const transformedDistrict = locationData?.district?.map((i) => ({
    label: i.name,
    value: i._id,
    dId: i.division_id,
    myid: i.id,
  }));
  const transformedSubDistrict = locationData?.upazila?.map((i) => ({
    label: i.name,
    value: i._id,
    dId: i.district_id,
    myid: i.id,
  }));
  const transformedStatus = [
    { value: "active", label: "Active" },
    { value: "inactive", label: "Inactive" },
  ];

  const getCategory = useGetCategory();
  const {
    data: categoryhData,
    isLoading: isCategoryLoading,
    error: categoryError,
  } = useQuery({ queryKey: "category", queryFn: getCategory });

  const getTopic = useGetTopic();
  const {
    data: topicData,
    isLoading: istopicLoading,
    error: topicError,
  } = useQuery({ queryKey: "topic", queryFn: getTopic });

  const transformedTopics = topicData?.topics?.map((topic) => ({
    label: topic.name,
    value: topic._id,
  }));

  // +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++

  const updateNews = useUpdateNews(editId?._id);
  // init
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
    reset,
    watch,
  } = useForm({
    resolver: yupResolver(newsSchema),
  });

  useEffect(() => {
    if (editId) {
      const selectedDivision = transformedDivistion?.find(
        (item) => item.value === editId.division
      );
      const selectedDistrict = transformedDistrict?.find(
        (item) => item.value === editId.district
      );
      const selectedSubDistrict = transformedSubDistrict?.find(
        (item) => item.value === editId.upazila
      );
      const selectedReporter = transformedUser?.find(
        (item) => item.value === editId.reporters
      );
      const selectedStatus = transformedStatus?.find(
        (item) => item.value === editId.status
      );

      const selectedCategories = editId.categoryList?.filter((catId) =>
        categoryhData?.categorys?.some((cat) => cat._id === catId)
      );

      const selectedTopic = editId.topicList?.filter((catId) =>
        topicData?.categorys?.some((cat) => cat._id === catId)
      );

      reset({
        title: editId.title || "",
        subTitle: editId.subTitle || "",
        division: selectedDivision || null,
        district: selectedDistrict || null,
        subDistrict: selectedSubDistrict || null,
        repoters: selectedReporter || null,
        status: selectedStatus || null,
        selectedCategories: selectedCategories || [],
        selectedTopic: selectedTopic || [],
        description: editId.discription || "",
        seoTitle: editId.metaTitle || "",
        metaDescription: editId.metaDiscription || "",
        image: editId.image ? `${IMAGE_URL}/${editId.image}` : null,
        // Add these boolean flags:
        leadNews: editId.leadNews || false,
        liveNews: editId.liveNews || false,
        categoryPin: editId.categoryPin || false,
        topNews: editId.topNews || false,
      });

      setEdited(true);
    }
  }, [editId, reset]);

  const createNews = useCreateNews();
  // const navData = data.data;

  const [loading, setLoading] = useState(false);
  const [edited, setEdited] = useState(editId ? true : false);

  const mutation = useMutation({
    mutationFn: (data) => {
      return editId ? updateNews(data) : createNews(data);
    },
    onSuccess: (data) => {
      setLoading(false);
      toast.success("Created Successfully");
      reset();
      onSuccessCreated(1);
    },
    onError: (error) => {
      toast.error(error.message || "Something went wrong!");
      setLoading(false);
    },
  });

  const onSubmit = (formData) => {
    setLoading(true);
    try {
      const data = new FormData();
      // Required field checks
      if (!formData.title?.trim()) {
        toast.warning("Title is required!");
        setLoading(false);
        return;
      }

      if (!formData.repoters || !formData.repoters.value) {
        toast.warning("Reporter is required!");
        setLoading(false);
        return;
      }

      if (!formData.description?.trim()) {
        toast.warning("Description is required!");
        setLoading(false);
        return;
      }

      if (
        !formData.selectedCategories ||
        formData.selectedCategories.length === 0
      ) {
        toast.warning("At least one category is required!");
        setLoading(false);
        return;
      }

      if (!formData.image) {
        toast.warning("Image is required!");
        setLoading(false);
        return;
      }

      // Append required fields
      data.append("title", formData.title);
      data.append("reporters", formData.repoters.value);
      data.append("discription", formData.description);
      formData.selectedCategories.forEach((catId) => {
        data.append("categoryList", catId);
      });
      data.append("image", formData.image);

      // Optional fields
      if (formData.subTitle) data.append("subTitle", formData.subTitle);
      if (formData.selectedTopic?.length > 0) {
        formData.selectedTopic.forEach((catId) => {
          data.append("topicList", catId);
        });
      }
      if (formData.seoTitle) data.append("metaTitle", formData.seoTitle);
      if (formData.metaDescription)
        data.append("metaDiscription", formData.metaDescription);
      if (formData.division?.value)
        data.append("division", formData.division.value);
      if (formData.district?.value)
        data.append("district", formData.district.value);
      if (formData.subDistrict?.value)
        data.append("upazila", formData.subDistrict.value);
      if (formData.status?.value) data.append("status", formData.status.value);
      data.append("leadNews", formData.leadNews);
      data.append("liveNews", formData.liveNews);
      data.append("categoryPin", formData.categoryPin);
      data.append("topNews", formData.topNews);
      // Submit form
      mutation.mutate(data);
    } catch (error) {
      setLoading(false);
      console.error("Caught error in handleSubmit:", error.message);
      toast.error(error.message);
    }
  };
  return (
    <div className="container-fluid">
      <form onSubmit={handleSubmit(onSubmit)} action="">
        <div className="row">
          <div className="col-sm-9">
            <div className="row">
              <div className="col-sm-12">
                <p className="brand-text border-bottom border-primary my-4">
                  Title Section
                </p>
              </div>
              {/* title */}
              <div className="col-sm-4">
                <Input
                  icon="title"
                  {...register("title")}
                  error={errors.name?.message}
                  type="text"
                  placeholder={"ex: Trump says travel ban.."}
                  label="News Title"
                />
              </div>
              {/* sub title */}
              <div className="col-sm-4">
                <Input
                  icon="title"
                  {...register("subTitle")}
                  error={errors.name?.message}
                  type="text"
                  placeholder={"ex: Trump says travel ban.."}
                  label="News Sub Title"
                />
              </div>

              <div className="col-sm-12">
                <p className="brand-text border-bottom border-primary my-4">
                  Status Section
                </p>
              </div>
              {/* lead News */}
              <div className="col-sm-3 mt-4 pt-2">
                <Controller
                  name="leadNews"
                  control={control}
                  defaultValue={false}
                  render={({ field }) => (
                    <Checkbox
                      id="leadNews"
                      title="Lead News Status"
                      checked={field.value}
                      onChange={(e) => field.onChange(e.target.checked)}
                    />
                  )}
                />
              </div>
              {/* live News */}
              <div className="col-sm-3 mt-4 pt-2">
                <Controller
                  name="liveNews"
                  control={control}
                  defaultValue={false}
                  render={({ field }) => (
                    <Checkbox
                      id="liveNews"
                      title="Live News Status"
                      checked={field.value}
                      onChange={(e) => field.onChange(e.target.checked)}
                    />
                  )}
                />
              </div>
              {/* category Pin News */}
              <div className="col-sm-3 mt-4 pt-2">
                <Controller
                  name="categoryPin"
                  control={control}
                  defaultValue={false}
                  render={({ field }) => (
                    <Checkbox
                      id="CategoryPin"
                      title="category Pin"
                      checked={field.value}
                      onChange={(e) => field.onChange(e.target.checked)}
                    />
                  )}
                />
              </div>
              {/* Top News */}
              <div className="col-sm-3 mt-4 pt-2">
                <Controller
                  name="topNews"
                  control={control}
                  defaultValue={false}
                  render={({ field }) => (
                    <Checkbox
                      id="topNews"
                      title="Top News Status"
                      checked={field.value}
                      onChange={(e) => field.onChange(e.target.checked)}
                    />
                  )}
                />
              </div>
              <div className="col-sm-12">
                <p className="brand-text border-bottom border-primary my-4">
                  Location Section
                </p>
              </div>
              {/* Division select */}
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

              {/* District select */}
              <div className="col-sm-4">
                <Controller
                  name="district"
                  control={control}
                  render={({ field }) => (
                    <Select
                      {...field}
                      isClearable
                      options={transformedDistrict?.filter(
                        (district) =>
                          !watch("division") ||
                          district?.dId === watch("division")?.myId
                      )}
                      placeholder="Select a District"
                      label="Select a District"
                    />
                  )}
                />
              </div>
              {/* Upazila (Sub-District) select */}
              <div className="col-sm-4">
                <Controller
                  name="subDistrict"
                  control={control}
                  render={({ field }) => (
                    <Select
                      {...field}
                      isClearable
                      options={transformedSubDistrict?.filter(
                        (upazila) =>
                          !watch("district") ||
                          upazila?.dId === watch("district")?.myid
                      )}
                      placeholder="Select an Upazila"
                      label="Select an Upazila"
                    />
                  )}
                />
              </div>
              <div className="col-sm-12">
                <p className="brand-text border-bottom border-primary my-4">
                  Others
                </p>
              </div>
              {/* discripoin */}
              <div className="col-sm-6">
                <Label className="mt-3" label={`News Description `} />
                <Controller
                  name="description"
                  control={control}
                  defaultValue=""
                  render={({ field }) => (
                    <ReactQuill
                      key={quillKey}
                      {...field}
                      theme="snow"
                      className="bg-white"
                      onChange={(content) => field.onChange(content)}
                    />
                  )}
                />
              </div>
              <div className="col-sm-12">
                <p className="brand-text border-bottom border-primary my-4">
                  SEO Section
                </p>
              </div>
              {/* seo */}
              <div className="col-sm-4">
                <Input
                  icon="title"
                  {...register("seoTitle")}
                  error={errors.name?.message}
                  type="text"
                  placeholder={"ex: Trump says travel ban.."}
                  label="SEO Title"
                />
              </div>
              <div className="col-sm-4"></div>

              {/* meta discripoin */}
              <div className="col-sm-6">
                <Label className="mt-3" label={`Meta Description `} />
                <Controller
                  name="metaDescription"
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
            </div>
          </div>
          {/* category Muli select */}
          <div className="col-sm-3">
            {/* reporters select */}
            <div>
              <Controller
                name="repoters"
                control={control}
                render={({ field }) => (
                  <Select
                    {...field}
                    isClearable
                    options={transformedUser}
                    placeholder="Select a Repoters"
                    label="Select a Repoters"
                  />
                )}
              />
            </div>
            {/* active and Inactive */}
            <div>
              <Controller
                name="status"
                control={control}
                render={({ field }) => (
                  <Select
                    {...field}
                    isClearable
                    options={transformedStatus}
                    placeholder="active / inactive"
                    label="Select a Status"
                  />
                )}
              />
            </div>
            {/* Category Multi Select */}
            <div className="bg-white rounded p-3 shadow mb-3">
              <p className="fw-bold mb-3">Select Category</p>

              <Controller
                name="selectedCategories"
                control={control}
                defaultValue={[]} // array of selected IDs
                render={({ field }) => {
                  const handleCheckboxChange = (e) => {
                    const { value, checked } = e.target;
                    const newValue = checked
                      ? [...field.value, value] // add category ID
                      : field.value.filter((id) => id !== value); // remove category ID
                    field.onChange(newValue);
                  };

                  return (
                    <div style={{ maxHeight: "150px", overflowY: "auto" }}>
                      {categoryhData?.categorys?.map((category) => (
                        <div className="form-check" key={category._id}>
                          <input
                            className="form-check-input"
                            type="checkbox"
                            id={`checkbox-${category._id}`}
                            value={category._id}
                            checked={field.value.includes(category._id)}
                            onChange={handleCheckboxChange}
                          />
                          <label
                            className="form-check-label"
                            htmlFor={`checkbox-${category._id}`}
                          >
                            {category.name}
                          </label>
                        </div>
                      ))}
                    </div>
                  );
                }}
              />
            </div>

            {/* Topic Muli select */}
            <div className="bg-white rounded p-3 shadow mb-3">
              <p className="fw-bold mb-3">Select Topic</p>
              <Controller
                name="selectedTopic"
                control={control}
                defaultValue={[]} // array of selected IDs
                render={({ field }) => {
                  const handleCheckboxChange = (e) => {
                    const { value, checked } = e.target;
                    const newValue = checked
                      ? [...field.value, value] // add category ID
                      : field.value.filter((id) => id !== value); // remove category ID
                    field.onChange(newValue);
                  };

                  return (
                    <div style={{ maxHeight: "150px", overflowY: "auto" }}>
                      {topicData?.categorys?.map((category) => (
                        <div className="form-check" key={category._id}>
                          <input
                            className="form-check-input"
                            type="checkbox"
                            id={`checkbox-${category._id}`}
                            value={category._id}
                            checked={field.value.includes(category._id)}
                            onChange={handleCheckboxChange}
                          />
                          <label
                            className="form-check-label"
                            htmlFor={`checkbox-${category._id}`}
                          >
                            {category.name}
                          </label>
                        </div>
                      ))}
                    </div>
                  );
                }}
              />
            </div>

            {/* Image Upload */}
            <Controller
              name="image"
              control={control}
              defaultValue={null}
              render={({ field }) => (
                <ImageUpload
                  label="Featured Image"
                  name="image"
                  value={field.value}
                  onChange={field.onChange}
                />
              )}
            />
          </div>

          {/* end */}
          <div className="col-sm-12 my-5">
            <BrandButton
              type="submit"
              // title={`${!loading ? "Login" : "Loading...."}`}
              title={`Save Change`}
              className="my-5"
            />
          </div>
        </div>
      </form>
    </div>
  );
}

export default RoleForm;
