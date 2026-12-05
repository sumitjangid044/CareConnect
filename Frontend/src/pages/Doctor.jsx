
import React, { useContext, useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { AppContext } from '../context/AppContext'

const Doctor = () => {

    const { speciality } = useParams()
    const [filterDoc, setFilterDoc] = useState([])
    const [showFilter, setShowFilter] = useState(false)

    const navigate = useNavigate()
    const { doctors } = useContext(AppContext)

    // Normalize speciality
    const normalize = (str = '') =>
        str.toLowerCase().replace(/[^a-z0-9]/g, '')

    // Database speciality mapping
    const specialityGroups = [
        ['generalphysician', 'generalmedicine', 'generalpractitioner'],
        ['gynecologist', 'gynaecologist', 'gynecology', 'gynaecology'],
        ['dermatologist', 'dermatology'],
        ['pediatricians', 'pediatrician', 'paediatrician', 'pediatrics', 'paediatrics'],
        ['neurologist', 'neurology'],
        ['gastroenterologist', 'gastroenterology']
    ]

    // Match frontend and database speciality
    const isSameSpeciality = (dbSpeciality, selectedSpeciality) => {

        const dbValue = normalize(dbSpeciality)
        const selectedValue = normalize(selectedSpeciality)

        const group = specialityGroups.find(
            items => items.includes(selectedValue)
        )

        if (group) {
            return group.includes(dbValue)
        }

        return dbValue === selectedValue
    }

    // Apply doctor filter
    useEffect(() => {

        if (speciality) {

            const filtered = doctors.filter(doc =>
                isSameSpeciality(doc.speciality, speciality)
            )

            setFilterDoc(filtered)

        } else {

            setFilterDoc(doctors)

        }

    }, [doctors, speciality])

    // Speciality list
    const specialities = [
        "General physician",
        "Gynecologist",
        "Dermatologist",
        "Pediatricians",
        "Neurologist",
        "Gastroenterologist"
    ]

    return (
        <div>

            <div className='flex flex-col sm:flex-row items-start gap-5 mt-5'>

                {/* Mobile Filter Button */}
                <button
                    className={`py-1 px-3 border rounded text-sm transition-all sm:hidden ${
                        showFilter ? 'bg-[#5f6FFF] text-white' : ''
                    }`}
                    onClick={() => setShowFilter(prev => !prev)}
                >
                    Filters
                </button>

                {/* Sticky Speciality Sidebar */}
                <div className='flex flex-col gap-4 sm:sticky sm:top-24 sm:self-start sm:shrink-0 sm:z-40 sm:bg-white'>

                    {/* Category Heading */}
                    <p className='text-gray-600'>
                        Speciality Category.
                    </p>

                    {/* Speciality Filter */}
                    <div
                        className={`flex-col gap-4 text-sm text-gray-600 ${
                            showFilter ? 'flex' : 'hidden sm:flex'
                        }`}
                    >

                        {specialities.map((item, i) => (

                            <p
                                key={i}
                                onClick={() => {

                                    const isActive = speciality &&
                                        isSameSpeciality(item, speciality)

                                    navigate(
                                        isActive
                                            ? '/doctors'
                                            : `/doctors/${item}`
                                    )

                                    setShowFilter(false)
                                }}
                                className={`px-4 py-2 border rounded cursor-pointer hover:bg-gray-100 ${
                                    speciality &&
                                    isSameSpeciality(item, speciality)
                                        ? "bg-indigo-100 text-black"
                                        : ""
                                }`}
                            >
                                {item}
                            </p>

                        ))}

                    </div>

                </div>

                {/* Doctors Grid */}
                <div className='w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 gap-y-6'>

                    {filterDoc.length > 0 ? (

                        filterDoc.map((item, index) => (

                            <div
                                onClick={() => navigate(`/appointment/${item._id}`)}
                                className='border border-blue-200 rounded-xl overflow-hidden cursor-pointer hover:-translate-y-2.5 transition-all duration-500'
                                key={item._id || index}
                            >

                                <img
                                    className='bg-blue-50 w-full'
                                    src={item.image}
                                    alt={item.name}
                                />

                                <div className='p-4'>

                                    <div className={`flex items-center gap-2 text-sm ${
                                        item.available
                                            ? 'text-green-500'
                                            : 'text-gray-500'
                                    }`}>

                                        <p className={`w-2 h-2 ${
                                            item.available
                                                ? 'bg-green-500'
                                                : 'bg-gray-500'
                                        } rounded-full`}></p>

                                        <p>
                                            {item.available
                                                ? 'Available'
                                                : 'Not Available'}
                                        </p>

                                    </div>

                                    <p className='text-gray-900 text-lg font-medium'>
                                        {item.name}
                                    </p>

                                    <p className='text-gray-600 text-sm'>
                                        {item.speciality}
                                    </p>

                                </div>

                            </div>

                        ))

                    ) : (

                        <div className='col-span-full text-center py-10'>

                            <p className='text-gray-500 text-lg'>
                                {doctors.length === 0
                                    ? 'Loading doctors or no doctors available.'
                                    : 'No doctors found for this speciality.'}
                            </p>

                        </div>

                    )}

                </div>

            </div>

        </div>
    )
}

export default Doctor
