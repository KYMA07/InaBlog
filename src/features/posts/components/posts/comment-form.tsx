"use client";

import {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardAction,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Send } from "lucide-react";
import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { Controller, useForm } from "react-hook-form";
import {
  type Post,
  type Name,
  type ProfPic,
  type CommentInput,
  commentInputSchema,
} from "../../schema";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Field,
  FieldLabel,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  FieldContent,
  FieldTitle,
} from "@/components/ui/field";

interface cardFormProps {
  onSubmit: (values: CommentInput) => void;
  isPending?: boolean;
  defaultValues?: CommentInput;
  submitLabel?: String;
  onCancel?: () => void;
}
export function CommentForm({
  onSubmit,
  isPending,
  defaultValues = { body: "" },
  submitLabel,
  onCancel,
}: cardFormProps) {
  //     const {
  //     register,
  //     handleSubmit,
  //     formState: { errors },
  //   } = useForm({
  //     resolver: zodResolver(postInputSchema),
  //     defaultValues: {title:"", body:""}
  //   })

  const form = useForm<CommentInput>({
    resolver: zodResolver(commentInputSchema),
    defaultValues,
  });
  //    const onSubmit = (data: z.infer<typeof postInputSchema>) => {
  //    console.log(data)
  //   };
  return (
    <div className="mx-auto max-w-2xl space-y-4 p-6 ">
      <div>
        {/* <Card  className="grid grid-rows-[auto_auto_1fr_auto] overflow-hidden pt-0m p-2 pt-4">
                    <CardTitle className="text-lg leading-snug font-semibold text-balance space-y-4" >  */}
        <Label
          className="text-lg leading-snug font-semibold text-balance"
          htmlFor="title"
        >
          Karina
        </Label>
        {/* </CardTitle> */}
        <form
          onSubmit={form.handleSubmit((values) => {
            onSubmit(values);
            form.reset();
          })}
        >
          <FieldGroup>
            <Controller
              control={form.control}
              name="body"
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <div className="flex items-center justify-between">
                    {/* <FieldLabel htmlFor="body">Message</FieldLabel> */}
                    {/* <span className="text-muted-foreground text-xs">0/500</span> */}
                  </div>
                  <Textarea
                    {...field}
                    id="body"
                    placeholder="whats on your mind"
                    className="min-h-12.5"
                  />
                  <FieldError>{fieldState.error?.message}</FieldError>
                </Field>
              )}
            />
            {/* <CardFooter className="gap-2 justify-end"> */}
            <Button type="submit" variant="outline" size="lg">
              <Send /> {submitLabel}
            </Button>
            {onCancel && (
              <Button
                type="button"
                variant="ghost"
                size="lg"
                onClick={onCancel}
              >
                {" "}
                Cancel
              </Button>
            )}
            {/* </CardFooter> */}
          </FieldGroup>
        </form>
        {/* 
                </Card> */}
      </div>
    </div>
  );
}

{
  /* <input {...register("title")} />
            <p>{errors.title?.message}</p>

            <input {...register("body")} />
            <p>{errors.body?.message}</p>

            <button type="submit">Submit</button> */
}
