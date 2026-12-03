import React from 'react'
import AddEmployeeHeader from '../components/addEmployee/AddEmployeeHeader'
import PersonalInfoForm from '../components/addEmployee/PersonalInfoForm'
import EmploymentDetailsForm from '../components/addEmployee/EmploymentDetailsForm'
import FormActions from '../components/addEmployee/FormActions'
import { useForm } from 'react-hook-form'
import { createEmployee } from '../../api/employeeApi'

const AddEmployee = () => {

    const { register, handleSubmit, watch, setValues, reset, formState: { errors } } = useForm({
        defaultValues: {
            name: '',
            email: '',
            bio: '',
            department: '',
            role: '',
            joiningDate: '',
            status: 'active',
            avatar: '',
            password: '12345678',
        }
    })

    const onSubmit = async (data) => {
        try {
            let res = await createEmployee(data);
            alert('employee created')
            reset()
        } catch (error) {
            console.log('error in api employee create', error)
        }
    }
    return (
        <div className='min-h-screen bg-[var(--bg-main)] p-8'>
            <div className=' mx-auto'>
                <AddEmployeeHeader />
                <PersonalInfoForm register={register} />
                <EmploymentDetailsForm register={register} errors={errors} />
                <FormActions onSubmit={onSubmit} />
            </div>


        </div>
    )
}

export default AddEmployee