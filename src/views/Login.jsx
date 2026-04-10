import { createRef, useState } from "react";
import { AtSign, RectangleEllipsis } from "lucide-react";
import Spinner from "../assets/Spinner";

export default function Login() {
    const unameRef = createRef()
    const passwordRef = createRef()

    const [isLoading, setIsLoading] = useState(false)

    const onSubmit = async (ev) => {
        ev.preventDefault()
    }

    return (
        <div>
            <div className="main-section antialiased relative h-screen w-screen">
                <div className="text-black dark:text-white-dark min-h-screen">
                    <div>
                        <div className="relative flex min-h-screen items-center justify-center px-6 py-10 sm:px-16" >
                            <div className="mx-auto w-full max-w-lg p-9 bg-white rounded-md">
                                <div className="mb-10">
                                    <h1 className="text-3xl font-semibold uppercase text-primary md:text-4xl">Sign in</h1>
                                    <p className="text-base font-medium leading-normal text-white-dark">Enter your username/email and password to login</p>
                                </div>

                                {/* <AnimatePresence initial={false}>
                                    {message &&
                                        <motion.div initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0 }} className="alert mb-3">
                                            <p className="flex items-center gap-[15px] text-red-500">
                                                <CircleX />
                                                {message}
                                            </p>
                                        </motion.div>
                                    }
                                    {errors &&
                                        <motion.div initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0 }} className="alert mb-3">
                                            {Object.keys(errors).map(key => (
                                                <div className="flex items-start gap-[15px] text-red-500" key={key}>
                                                    <CircleX />
                                                    {errors[key][0]}
                                                </div>
                                            ))}
                                        </motion.div>
                                    }
                                </AnimatePresence> */}

                                <form onSubmit={onSubmit} className="space-y-5 dark:text-white">
                                    <div>
                                        <label htmlFor="uname">Username/Email</label>
                                        <div className="relative text-white-dark p-4 border border-black rounded-md">
                                            <input ref={unameRef} id="uname" name="uname" type="text" placeholder="Enter Username/Email" className="form-input w-full ps-10 placeholder:text-white-dark" />
                                            <span className="absolute start-4 top-1/2 -translate-y-1/2" >
                                                <AtSign />
                                            </span>
                                        </div>
                                    </div>
                                    <div className="mb-9">
                                        <label htmlFor="password">Password</label>
                                        <div className="relative text-white-dark p-4 border border-black rounded-md">
                                            <input ref={passwordRef} id="password" name="password" type="password" placeholder="Enter Password" className="form-input w-full ps-10 placeholder:text-white-dark" />
                                            <span className="absolute start-4 top-1/2 -translate-y-1/2">
                                                <RectangleEllipsis />
                                            </span>
                                        </div>
                                    </div>
                                    <div className="flex items-center content-center">
                                        <button type="submit" className="m-auto w-full max-w-[300px] border-0 uppercase p-4 border border-black rounded-md shadow-[0_10px_20px_-10px_rgba(67,97,238,0.44)] cursor-pointer">
                                            {isLoading ? (
                                                <Spinner />
                                            ) : (
                                                'Sign in'
                                            )}
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div >
            </div >
        </div >
    )
}