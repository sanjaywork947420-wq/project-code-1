// from small component

import React from 'react';
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import styles from "./SmallForm.module.css";



// schema for the inputs
const formSchema = z.object({
  username: z.string().min(2).max(50),
});




export default function LoginForm() {
  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      username: "",
    },
  });

  function onSubmit(values) {
    console.log(values);
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className={styles.formContainer}
      >

        {/* a single inpt box elemet */}
        <FormField
          control={form.control}
          name="username"
          render={({ field }) => (
            <FormItem className={styles.formItem}>
              <FormLabel className={styles.formLabel}>Username</FormLabel>
              <FormControl>
                <Input
                  placeholder="shadcn"
                  {...field}
                  className={styles.formInput}
                />
              </FormControl>
              <FormDescription className={styles.formDescription}>
                This is your public display name.
              </FormDescription>
              <FormMessage className={styles.formMessage} />
            </FormItem>
          )}
        />


         <FormField
          control={form.control}
          name="username"
          render={({ field }) => (
            <FormItem className={styles.formItem}>
              <FormLabel className={styles.formLabel}>Username</FormLabel>
              <FormControl>
                <Input
                  placeholder="shadcn"
                  {...field}
                  className={styles.formInput}
                />
              </FormControl>
              <FormDescription className={styles.formDescription}>
                This is your public display name.
              </FormDescription>
              <FormMessage className={styles.formMessage} />
            </FormItem>
          )}
        />
        <Button type="submit" className={styles.submitButton}>Submit</Button>
      </form>
    </Form>
  );
}
