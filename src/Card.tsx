import { Describe } from "./Describe";
import React from 'react'


export type CardProps = {
    name: string
    age: number
    title: string
    imageUrl: string
}








export function Card({ name, age, title, imageUrl }: CardProps) {
    return (

        <div className="main-container mx-auto w-120 h-157 shadow-2xl  bg-white rounded-4xl position-absolute">
            <div className="card-head flex items-center justify-center bg-blue-500 h-50 rounded-t-4xl">

            </div>
            <div className="card-body w-100 mx-auto flex-col justify-center items-center mt-20">
                <div className="card-info flex-col items-center justify-center h-auto w-full">
                    <h2 className="name text-2xl font-bold text-center text-4xl">{name}</h2>
                    <p className="bio text-gray-500 text-center text-2xl mt-3">{age}</p>
                    <p className="bio text-gray-500 text-center text-2xl mt-3">{title}</p>

                </div>
                <div className="socials flex justify-center items-center h-auto mx-auto my-5">
                    <Describe name={name} age={age} title={title} />
                </div>

                <div className="form flex justify-center items-center gap-x-4">
                    <a href="" className="w-2xl"><div className="sub-button text-white text-center bg-blue-800 hover:bg-blue-600 py-4 px-2xl rounded-4xl">Subscribe</div></a>

                    <a href="" className="w-2xl"><div className="message text-white text-center hover:bg-blue-600 bg-blue-800  py-4 px-2xl rounded-4xl">Message</div></a>
                </div>

                <div className="analytics flex justify-center items-center gap-x-10 mx-auto my-5 w-60">
                    <div className="likes flex items-center justify-center my-5">
                        <div></div>
                        <p className="text-center  text-black text-xl"></p>
                    </div>

                    <div className="vr border-black  h-5 "></div>

                    <div className="comments flex items-center justify-center my-5 gap-1.5">
                        <div></div>
                        <p className="text-center  text-black text-xl"></p>
                    </div>

                    <div className="vr border-black h-5"></div>

                    <div className="shares flex items-center justify-center my-5">
                        <div></div>
                        <p className="text-center  text-black text-xl"></p>
                    </div>
                </div>

            </div>

            <div className="flex items-center justify-center position-absolute h-50 w-50 mx-auto rounded-full  border-white border-4 outline-4 outline-blue-500 -translate-y-150">
                <img
                    src={imageUrl}
                    alt={name}
                    className="w-full h-full rounded-full object-cover"
                />
            </div>
        </div>


    )
}

