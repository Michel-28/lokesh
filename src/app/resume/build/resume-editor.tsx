'use client';

import { useState } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Separator } from '@/components/ui/separator';
import { PlusCircle, Trash2 } from 'lucide-react';

const resumeSchema = z.object({
  fullName: z.string().min(1, 'Full name is required'),
  email: z.string().email('Invalid email address'),
  phoneNumber: z.string().min(1, 'Phone number is required'),
  address: z.string().min(1, 'Address is required'),
  summary: z.string().min(1, 'A professional summary is required').max(500, 'Summary is too long'),
  experience: z.array(z.object({
    jobTitle: z.string().min(1, 'Job title is required'),
    company: z.string().min(1, 'Company name is required'),
    startDate: z.string().min(1, 'Start date is required'),
    endDate: z.string(),
    description: z.string().min(1, 'Description is required'),
  })),
  education: z.array(z.object({
    school: z.string().min(1, 'School name is required'),
    degree: z.string().min(1, 'Degree is required'),
    graduationDate: z.string().min(1, 'Graduation date is required'),
  })),
  skills: z.string().min(1, 'Please list some skills'),
});

type ResumeFormValues = z.infer<typeof resumeSchema>;

export function ResumeEditor() {
  const form = useForm<ResumeFormValues>({
    resolver: zodResolver(resumeSchema),
    defaultValues: {
      fullName: '',
      email: '',
      phoneNumber: '',
      address: '',
      summary: '',
      experience: [{ jobTitle: '', company: '', startDate: '', endDate: '', description: '' }],
      education: [{ school: '', degree: '', graduationDate: '' }],
      skills: '',
    },
  });

  const { fields: experienceFields, append: appendExperience, remove: removeExperience } = useFieldArray({
    control: form.control,
    name: 'experience',
  });

  const { fields: educationFields, append: appendEducation, remove: removeEducation } = useFieldArray({
    control: form.control,
    name: 'education',
  });

  function onSubmit(values: ResumeFormValues) {
    // For now, we'll just log the values.
    // In the future, we would use these values to generate a resume preview.
    console.log(values);
    alert('Resume data captured! Check the console. Preview functionality coming soon.');
  }
  
  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-12 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-8">
            {/* Personal Information */}
            <Card>
                <CardHeader>
                    <CardTitle>Personal Information</CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField control={form.control} name="fullName" render={({ field }) => (
                        <FormItem><FormLabel>Full Name</FormLabel><FormControl><Input placeholder="John Doe" {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                    <FormField control={form.control} name="email" render={({ field }) => (
                        <FormItem><FormLabel>Email</FormLabel><FormControl><Input placeholder="john.doe@example.com" {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                    <FormField control={form.control} name="phoneNumber" render={({ field }) => (
                        <FormItem><FormLabel>Phone Number</FormLabel><FormControl><Input placeholder="(123) 456-7890" {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                    <FormField control={form.control} name="address" render={({ field }) => (
                        <FormItem><FormLabel>Address / Location</FormLabel><FormControl><Input placeholder="San Francisco, CA" {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                </CardContent>
            </Card>

            {/* Professional Summary */}
             <Card>
                <CardHeader>
                    <CardTitle>Professional Summary</CardTitle>
                    <CardDescription>Write a short summary of your skills and experience.</CardDescription>
                </CardHeader>
                <CardContent>
                    <FormField control={form.control} name="summary" render={({ field }) => (
                        <FormItem><FormControl><Textarea rows={5} {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                </CardContent>
            </Card>

            {/* Work Experience */}
            <Card>
                <CardHeader>
                    <CardTitle>Work Experience</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                    {experienceFields.map((field, index) => (
                    <div key={field.id} className="p-4 border rounded-md relative space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <FormField control={form.control} name={`experience.${index}.jobTitle`} render={({ field }) => (
                            <FormItem><FormLabel>Job Title</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                        )} />
                        <FormField control={form.control} name={`experience.${index}.company`} render={({ field }) => (
                            <FormItem><FormLabel>Company</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                        )} />
                        <FormField control={form.control} name={`experience.${index}.startDate`} render={({ field }) => (
                            <FormItem><FormLabel>Start Date</FormLabel><FormControl><Input type="month" {...field} /></FormControl><FormMessage /></FormItem>
                        )} />
                        <FormField control={form.control} name={`experience.${index}.endDate`} render={({ field }) => (
                            <FormItem><FormLabel>End Date (or leave blank)</FormLabel><FormControl><Input type="month" {...field} /></FormControl><FormMessage /></FormItem>
                        )} />
                        </div>
                        <FormField control={form.control} name={`experience.${index}.description`} render={({ field }) => (
                            <FormItem><FormLabel>Job Description / Achievements</FormLabel><FormControl><Textarea rows={4} {...field} /></FormControl><FormMessage /></FormItem>
                        )} />
                         {experienceFields.length > 1 && <Button type="button" variant="ghost" size="icon" className="absolute top-2 right-2" onClick={() => removeExperience(index)}><Trash2 className="h-4 w-4" /></Button>}
                    </div>
                    ))}
                    <Button type="button" variant="outline" size="sm" onClick={() => appendExperience({ jobTitle: '', company: '', startDate: '', endDate: '', description: '' })}>
                    <PlusCircle className="mr-2 h-4 w-4" /> Add Experience
                    </Button>
                </CardContent>
            </Card>
            
            {/* Education */}
            <Card>
                <CardHeader>
                    <CardTitle>Education</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                    {educationFields.map((field, index) => (
                    <div key={field.id} className="p-4 border rounded-md relative space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <FormField control={form.control} name={`education.${index}.school`} render={({ field }) => (
                                <FormItem><FormLabel>School / University</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                            )} />
                            <FormField control={form.control} name={`education.${index}.degree`} render={({ field }) => (
                                <FormItem><FormLabel>Degree / Field of Study</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                            )} />
                             <FormField control={form.control} name={`education.${index}.graduationDate`} render={({ field }) => (
                                <FormItem><FormLabel>Graduation Date</FormLabel><FormControl><Input type="month" {...field} /></FormControl><FormMessage /></FormItem>
                            )} />
                        </div>
                        {educationFields.length > 1 && <Button type="button" variant="ghost" size="icon" className="absolute top-2 right-2" onClick={() => removeEducation(index)}><Trash2 className="h-4 w-4" /></Button>}
                    </div>
                    ))}
                    <Button type="button" variant="outline" size="sm" onClick={() => appendEducation({ school: '', degree: '', graduationDate: '' })}>
                    <PlusCircle className="mr-2 h-4 w-4" /> Add Education
                    </Button>
                </CardContent>
            </Card>

             {/* Skills */}
             <Card>
                <CardHeader>
                    <CardTitle>Skills</CardTitle>
                    <CardDescription>List your relevant skills, separated by commas.</CardDescription>
                </CardHeader>
                <CardContent>
                    <FormField control={form.control} name="skills" render={({ field }) => (
                        <FormItem><FormControl><Textarea placeholder="e.g., JavaScript, React, Node.js, Project Management" rows={4} {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                </CardContent>
            </Card>

        </div>

        {/* Action Buttons & Preview */}
        <div className="lg:col-span-1">
          <Card className="sticky top-4">
            <CardHeader>
              <CardTitle>Preview & Download</CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-sm text-muted-foreground">Resume preview will be shown here. This feature is coming soon.</p>
                <div className="aspect-[1/1.41] mt-4 bg-muted rounded-md flex items-center justify-center">
                    <p className="text-sm text-muted-foreground">Preview</p>
                </div>
            </CardContent>
            <CardContent>
              <Button type="submit" className="w-full">Save and Preview</Button>
            </CardContent>
          </Card>
        </div>
      </form>
    </Form>
  );
}
