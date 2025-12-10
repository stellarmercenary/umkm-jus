'use server'
import z from "zod";
import {prisma} from "@/lib/prisma"
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

const TransactionSchema = z.object({
    employee: z.string().min(4),
    method: z.string().min(4)
})

export const saveTransaction = async (prevState: any, formdata: FormData) => {
    const validatedFields = TransactionSchema.safeParse(Object.fromEntries(formdata.entries()));
    if(!validatedFields.success){
        return {
            Error: validatedFields.error.flatten().fieldErrors
        }
    }
    try {
        await prisma.transaction.create({
            data: {
                employee: validatedFields.data.employee,
                method: validatedFields.data.method
            }
        })
    } catch (error) {
        return {message: "fail to create Transaction"}
    }
    revalidatePath('/transaction')
    redirect('/transaction');
}

export const updateTransaction = async (id: string, prevState : any, formdata: FormData) => {
    const validatedFields = TransactionSchema.safeParse(Object.fromEntries(formdata.entries()));
    if(!validatedFields.success){
        return {
            Error: validatedFields.error.flatten().fieldErrors
        }
    }
    try {
        await prisma.transaction.update({
            data: {
                employee: validatedFields.data.employee,
                method: validatedFields.data.method
            },
            where: {id}
        })
    } catch (error) {
        return {message: "fail to update Transaction"}
    }
    revalidatePath('/transaction')
    redirect('/transaction');
}
export const deleteTransaction = async (id: string) => {

    try {
        await prisma.transaction.delete({
            where: {id}
        })
    } catch (error) {
        return {message: "fail to delete Transaction"}
    }
    revalidatePath('/transaction')
}