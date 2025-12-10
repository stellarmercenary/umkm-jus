import UpdateForm from "@/components/edit-form"
import { getTransactionById } from "@/lib/data"
import { notFound } from "next/navigation";

export default async function UpdateTransactionPage(props: { params: any }) {
  const params = await props.params;  // <- ini penting
  const id = params.id;
    const transaction = await getTransactionById(id);

    if(!transaction){
        notFound();
    }

  return (
    <div className='max-w-md mx-auto mt-5'>
    <h1 className='text-2xl text-center mb-2'>Update Transaction</h1>
    <UpdateForm transaction={transaction}/>
    </div>
  )
}
