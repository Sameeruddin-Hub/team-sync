import { useQuery } from "@tanstack/react-query";
import { getAllDepartments } from "../api/departmentApi";
import { useNavigate } from "react-router";

export const useDepartment = () => {
    let navigate = useNavigate();
    let { data, isPending } = useQuery({
        queryKey: ['departments'],
        queryFn: getAllDepartments,
    })

    return { data, isPending, navigate }
}