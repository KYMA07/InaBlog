"use client";

import { Card, CardFooter, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Send } from "lucide-react";
import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { Controller, useForm, SubmitHandler } from "react-hook-form";
import { type PostInput, postInputSchema } from "../../schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { Field, FieldError, FieldGroup } from "@/components/ui/field";

interface postFormProps {
  onSubmit: (values: PostInput) => void;
  isPending?: boolean;
  defaultValues?: PostInput;
  submitLabel?: String;
  onCancel?: () => void;
}

export function PostForm({ onSubmit, submitLabel, onCancel }: postFormProps) {
  // export function PostForm() {
  // const {
  //   register,
  //   handleSubmit,
  //   formState: { errors },
  // } = useForm<postFormProps>({});

  const form = useForm<PostInput>({
    mode: "onChange",
    resolver: zodResolver(postInputSchema),
    defaultValues: { title: "", body: "" },
  });
  // const onSubmit = (data: z.infer<typeof postInputSchema>) => {
  //   console.log(data);
  // };
  // const onSubmit: SubmitHandler<PostInput> = (data) => ;
  return (
    <div className="mx-auto max-w-2xl ">
      <div>
        <Card className="grid grid-rows-[auto_auto_1fr_auto] overflow-hidden pt-0m p-2 pt-4">
          <CardTitle className="text-lg leading-snug font-semibold text-balance space-y-4">
            <div className="flex items-center space-x-4">
              <Avatar>
                <AvatarImage
                  src={
                    "https://imgs.search.brave.com/4lZ7Gt3q5bs_DrxYuiyR4M14f1oT43bD-R-WMiWRgOk/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzL2E1L2Nm/L2Q3L2E1Y2ZkN2Rl/ZDAwNmYwOGNlMzFk/Y2FkZWFjOGQ4Yjgx/LmpwZw"
                  }
                />
              </Avatar>
              <Label
                className="text-lg leading-snug font-semibold text-balance"
                htmlFor="title"
              >
                Karina Ayacocho
              </Label>
            </div>
          </CardTitle>
          <form
            onSubmit={form.handleSubmit((values) => {
              onSubmit(values);
              form.reset();
            })}
          >
            <FieldGroup>
              <Controller
                control={form.control}
                name="title"
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <Input
                      {...field}
                      autoComplete="off"
                      id="title"
                      placeholder="Post title"
                    />
                    <FieldError>{fieldState.error?.message}</FieldError>
                  </Field>
                )}
              />
              <Controller
                control={form.control}
                name="body"
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <div className="flex items-center justify-between"></div>
                    <Textarea
                      {...field}
                      id="body"
                      placeholder="whats on your mind"
                      className="min-h-30"
                    />
                    <FieldError>{fieldState.error?.message}</FieldError>
                  </Field>
                )}
              />
              <CardFooter className="gap-2 justify-end">
                <Button type="submit" variant="outline" size="lg">
                  <Send />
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
              </CardFooter>
            </FieldGroup>
          </form>
        </Card>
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

// ("use client");

// import {
//   Card,
//   CardHeader,
//   CardFooter,
//   CardTitle,
//   CardAction,
//   CardDescription,
//   CardContent,
// } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";
// import { Textarea } from "@/components/ui/textarea";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { Send } from "lucide-react";
// import { Avatar, AvatarImage } from "@/components/ui/avatar";
// import { Controller, useForm } from "react-hook-form";
// import {
//   type Post,
//   type Name,
//   type ProfPic,
//   type PostInput,
//   postInputSchema,
// } from "../schema";
// import { zodResolver } from "@hookform/resolvers/zod";
// import {
//   Field,
//   FieldLabel,
//   FieldDescription,
//   FieldError,
//   FieldGroup,
//   FieldLegend,
//   FieldSeparator,
//   FieldSet,
//   FieldContent,
//   FieldTitle,
// } from "@/components/ui/field";

// interface postFormProps {
//   onSubmit: (values: PostInput) => void;
//   isPending?: boolean;
//   defaultValues?: PostInput;
//   submitLabel?: String;
//   onCancel?: () => void;
// }
// export function PostForm({
//   onSubmit,
//   isPending,
//   defaultValues = { title: "", body: "" },
//   submitLabel,
//   onCancel,
// }: postFormProps) {
//   //     const {
//   //     register,
//   //     handleSubmit,
//   //     formState: { errors },
//   //   } = useForm({
//   //     resolver: zodResolver(postInputSchema),
//   //     defaultValues: {title:"", body:""}
//   //   })

//   const form = useForm<PostInput>({
//     mode: "onChange",
//     resolver: zodResolver(postInputSchema),
//     defaultValues,
//   });
//   //    const onSubmit = (data: z.infer<typeof postInputSchema>) => {
//   //    console.log(data)
//   //   };
//   return (
//     <div className="mx-auto max-w-2xl ">
//       <div>
//         <Card className="grid grid-rows-[auto_auto_1fr_auto] overflow-hidden pt-0m p-2 pt-4">
//           <CardTitle className="text-lg leading-snug font-semibold text-balance space-y-4">
//             <div className="flex items-center space-x-4">
//               <Avatar>
//                 <AvatarImage
//                   src={
//                     "https://imgs.search.brave.com/4lZ7Gt3q5bs_DrxYuiyR4M14f1oT43bD-R-WMiWRgOk/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzL2E1L2Nm/L2Q3L2E1Y2ZkN2Rl/ZDAwNmYwOGNlMzFk/Y2FkZWFjOGQ4Yjgx/LmpwZw"
//                   }
//                 />
//               </Avatar>
//               <Label
//                 className="text-lg leading-snug font-semibold text-balance"
//                 htmlFor="title"
//               >
//                 Karina
//               </Label>
//             </div>
//           </CardTitle>
//           <form
//             onSubmit={form.handleSubmit((values) => {
//               onSubmit(values);
//               form.reset();
//             })}
//           >
//             <FieldGroup>
//               <Controller
//                 control={form.control}
//                 name="title"
//                 render={({ field, fieldState }) => (
//                   <Field data-invalid={fieldState.invalid}>
//                     {/* <FieldLabel htmlFor="title"> title</FieldLabel> */}
//                     <Input
//                       {...field}
//                       autoComplete="off"
//                       id="title"
//                       placeholder="Post title"
//                     />
//                     {/* <FieldDescription>Between 5 and 50 characters.</FieldDescription> */}
//                     <FieldError>{fieldState.error?.message}</FieldError>
//                   </Field>
//                 )}
//               />
//               <Controller
//                 control={form.control}
//                 name="body"
//                 render={({ field, fieldState }) => (
//                   <Field data-invalid={fieldState.invalid}>
//                     <div className="flex items-center justify-between">
//                       {/* <FieldLabel htmlFor="body">Message</FieldLabel> */}
//                       {/* <span className="text-muted-foreground text-xs">0/500</span> */}
//                     </div>
//                     <Textarea
//                       {...field}
//                       id="body"
//                       placeholder="whats on your mind"
//                       className="min-h-[120px]"
//                     />
//                     <FieldError>{fieldState.error?.message}</FieldError>
//                     <FieldDescription>
//                       {/* wla ako maisip pa  */}
//                     </FieldDescription>
//                   </Field>
//                 )}
//               />
//               <CardFooter className="gap-2 justify-end">
//                 <Button type="submit" variant="outline" size="lg">
//                   <Send /> {submitLabel}
//                 </Button>
//                 {onCancel && (
//                   <Button
//                     type="button"
//                     variant="ghost"
//                     size="lg"
//                     onClick={onCancel}
//                   >
//                     {" "}
//                     Cancel
//                   </Button>
//                 )}
//               </CardFooter>
//             </FieldGroup>
//           </form>
//         </Card>
//       </div>
//     </div>
//   );
// }

// {
//   /* <input {...register("title")} />
//             <p>{errors.title?.message}</p>

//             <input {...register("body")} />
//             <p>{errors.body?.message}</p>

//             <button type="submit">Submit</button> */
// }
