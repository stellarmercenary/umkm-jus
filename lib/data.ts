import {prisma} from "@/lib/prisma"

export const getTransaction = async (query:string, currentPage:number) => {
    try {
        const transactions = await prisma.transaction.findMany({
            where:{
                OR:[
                    {
                        employee:{
                            contains: query,
                            mode: 'insensitive'
                        }
                    },
                    {
                        method:{
                            contains: query,
                            mode: 'insensitive'
                        }
                    },
                ]
            },
    });

        return transactions;
    } catch (error) {
        throw new Error("Failed to fetch data");
    }
}

export const getTransactionById = async (id: string) => {
    try {
        const transaction = await prisma.transaction.findUnique({
            where: {id}
        });
        return transaction
    } catch (error) {
        throw new Error("Failed to fetch data");
    }
}