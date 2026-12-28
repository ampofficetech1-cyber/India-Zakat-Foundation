// portal/src/components/blogs/BlogEditor.tsx
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { ArrowLeft, CalendarClock, Save, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { FormField } from "@/components/shared/FormField";
import { SelectInput } from "@/components/shared/SelectInput";
import { RichTextEditor } from "@/components/shared/RichTextEditor";
import { TagInput } from "@/components/shared/TagInput";
import { Callout } from "@/components/shared/Callout";
import { CoverImageUpload } from "@/components/raise-cause/CoverImageUpload";
import { BlogStatusBadge } from "./BlogStatusBadge";
import {
    BLOG_EXCERPT_MAX,
    BLOG_TAGS_MAX,
    BLOG_TITLE_MAX,
    blogSchema,
    type BlogFormValues,
} from "@/lib/validation/blog.schema";
import { formatDateTime } from "@/lib/format";
import { BLOG_CATEGORIES } from "@/lib/mock/blogs";
import { ROUTES } from "@/constants/routes";
import { INPUT_CLASS, TEXTAREA_CLASS } from "@/constants/form-styles";
import type { Blog } from "@/types/blog";

const OUTLINE =
    "border-foreground/20 text-foreground hover:border-foreground hover:bg-foreground hover:text-background";

// ISO → value for <input type="datetime-local"> in the user's local time
function toLocalInput(iso?: string) {
    if (!iso) return "";
    const d = new Date(iso);
    const local = new Date(d.getTime() - d.getTimezoneOffset() * 60_000);
    return local.toISOString().slice(0, 16);
}

export function BlogEditor({ blog }: { blog?: Blog }) {
    const router = useRouter();

    const {
        register,
        control,
        handleSubmit,
        watch,
        getValues,
        setError,
        formState: { errors, isSubmitting },
    } = useForm<BlogFormValues>({
        resolver: zodResolver(blogSchema),
        defaultValues: {
            title: blog?.title ?? "",
            categoryId: blog?.categoryId ?? "",
            excerpt: blog?.excerpt ?? "",
            content: blog?.content ?? "",
            tags: blog?.tags ?? [],
            coverImage: null,
            publishMode: blog?.status === "Scheduled" ? "schedule" : "now",
            publishOn: blog?.status === "Scheduled" ? toLocalInput(blog.publishOn) : "",
            expiresOn: blog?.expiresOn ?? "",
        },
    });

    const titleLength = watch("title")?.length ?? 0;
    const excerptLength = watch("excerpt")?.length ?? 0;
    const publishMode = watch("publishMode");
    const nowLocal = toLocalInput(new Date().toISOString());

    const publish = (values: BlogFormValues) => {
        if (values.publishMode === "schedule") {
            toast.success("Blog scheduled", { description: `Goes live on ${formatDateTime(new Date(values.publishOn).toISOString())}` });
        } else {
            toast.success("Blog published", { description: values.title });
        }
        router.push(ROUTES.myBlogs);
    };

    const saveDraft = () => {
        if (getValues("title").trim().length < 3) {
            setError("title", { message: "Add a title before saving the draft" });
            return;
        }
        toast.success("Draft saved", { description: getValues("title") });
    };

    return (
        <form onSubmit={handleSubmit(publish)} noValidate className="space-y-6">
            <Link
                href={ROUTES.myBlogs}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
                <ArrowLeft className="size-4" /> Back to My Blogs
            </Link>

            {blog?.status === "Expired" && (
                <Callout>This blog has expired and is no longer visible. Set a new expiry date or clear it to republish.</Callout>
            )}

            <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
                {/* Main */}
                <div className="space-y-6 rounded-2xl border bg-card p-6 shadow-sm lg:p-8">
                    <FormField id="title" label="Title" required counter={`${titleLength}/${BLOG_TITLE_MAX}`} error={errors.title}>
                        <Input
                            id="title"
                            maxLength={BLOG_TITLE_MAX}
                            placeholder="A clear, specific title"
                            className={INPUT_CLASS}
                            aria-invalid={!!errors.title}
                            {...register("title")}
                        />
                    </FormField>

                    <FormField
                        id="excerpt"
                        label="Excerpt"
                        required
                        counter={`${excerptLength}/${BLOG_EXCERPT_MAX}`}
                        description="Shown on the blog listing and when shared."
                        error={errors.excerpt}
                    >
                        <Textarea
                            id="excerpt"
                            rows={3}
                            maxLength={BLOG_EXCERPT_MAX}
                            placeholder="One or two lines that make people want to read more"
                            className={TEXTAREA_CLASS}
                            aria-invalid={!!errors.excerpt}
                            {...register("excerpt")}
                        />
                    </FormField>

                    <FormField id="content" label="Content" required error={errors.content}>
                        <Controller
                            name="content"
                            control={control}
                            render={({ field }) => (
                                <RichTextEditor id="content" value={field.value} onChange={field.onChange} invalid={!!errors.content} />
                            )}
                        />
                    </FormField>
                </div>

                {/* Side panel */}
                <aside className="space-y-6">
                    <div className="space-y-5 rounded-2xl border bg-card p-5 shadow-sm">
                        <div className="flex items-center justify-between">
                            <span className="text-sm font-semibold text-foreground">Status</span>
                            <BlogStatusBadge status={blog?.status ?? "Draft"} />
                        </div>

                        <div className="space-y-2">
                            <span className="text-body font-semibold text-foreground">Cover Image</span>
                            <Controller
                                name="coverImage"
                                control={control}
                                render={({ field }) => (
                                    <CoverImageUpload
                                        id="coverImage"
                                        label="Blog cover image"
                                        required={false}
                                        aspectClassName="aspect-video"
                                        existingUrl={blog?.coverUrl}
                                        value={field.value}
                                        onChange={field.onChange}
                                        error={errors.coverImage?.message}
                                    />
                                )}
                            />
                        </div>

                        <FormField id="categoryId" label="Category" required error={errors.categoryId}>
                            <Controller
                                name="categoryId"
                                control={control}
                                render={({ field }) => (
                                    <SelectInput
                                        id="categoryId"
                                        value={field.value}
                                        onChange={field.onChange}
                                        options={BLOG_CATEGORIES}
                                        invalid={!!errors.categoryId}
                                    />
                                )}
                            />
                        </FormField>

                        <FormField
                            id="tags"
                            label="Tags"
                            description={`Up to ${BLOG_TAGS_MAX}. Press Enter or comma to add.`}
                            error={errors.tags as { message?: string } | undefined}
                        >
                            <Controller
                                name="tags"
                                control={control}
                                render={({ field }) => (
                                    <TagInput id="tags" value={field.value} onChange={field.onChange} max={BLOG_TAGS_MAX} invalid={!!errors.tags} />
                                )}
                            />
                        </FormField>
                    </div>

                    {/* Publishing */}
                    <div className="space-y-5 rounded-2xl border bg-card p-5 shadow-sm">
                        <h3 className="text-subheading text-foreground">Publishing</h3>

                        <Controller
                            name="publishMode"
                            control={control}
                            render={({ field }) => (
                                <RadioGroup value={field.value} onValueChange={field.onChange} className="grid grid-cols-2 gap-2">
                                    {[
                                        { value: "now", label: "Publish now", icon: Send },
                                        { value: "schedule", label: "Schedule", icon: CalendarClock },
                                    ].map(({ value, label, icon: Icon }) => (
                                        <Label
                                            key={value}
                                            htmlFor={`mode-${value}`}
                                            className="flex cursor-pointer items-center gap-2 rounded-xl border p-3 text-sm font-medium text-foreground transition-colors hover:bg-muted has-[[data-state=checked]]:border-primary has-[[data-state=checked]]:bg-primary/10"
                                        >
                                            <RadioGroupItem value={value} id={`mode-${value}`} className="sr-only" />
                                            <Icon className="size-4" /> {label}
                                        </Label>
                                    ))}
                                </RadioGroup>
                            )}
                        />

                        {publishMode === "schedule" && (
                            <FormField id="publishOn" label="Publish On" required error={errors.publishOn}>
                                <Input
                                    id="publishOn"
                                    type="datetime-local"
                                    min={nowLocal}
                                    className={INPUT_CLASS}
                                    aria-invalid={!!errors.publishOn}
                                    {...register("publishOn")}
                                />
                            </FormField>
                        )}

                        <FormField
                            id="expiresOn"
                            label="Expiry Date"
                            description="Optional. The blog is hidden after this date."
                            error={errors.expiresOn}
                        >
                            <Input id="expiresOn" type="date" className={INPUT_CLASS} aria-invalid={!!errors.expiresOn} {...register("expiresOn")} />
                        </FormField>

                        <div className="grid gap-3 border-t pt-5">
                            <Button type="submit" disabled={isSubmitting} className="h-12 rounded-xl text-body font-semibold shadow-brand">
                                {publishMode === "schedule" ? (
                                    <>
                                        <CalendarClock className="size-4" /> Schedule
                                    </>
                                ) : (
                                    <>
                                        <Send className="size-4" /> {blog?.status === "Published" ? "Update" : "Publish Now"}
                                    </>
                                )}
                            </Button>
                            <Button type="button" variant="outline" onClick={saveDraft} className={`h-12 rounded-xl text-body ${OUTLINE}`}>
                                <Save className="size-4" /> Save as Draft
                            </Button>
                        </div>
                    </div>
                </aside>
            </div>
        </form>
    );
}