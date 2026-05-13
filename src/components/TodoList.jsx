import {useTodo} from "../store/todoStore.js";
import { ToastContainer, toast } from 'react-toastify';
import {useEffect, useState} from "react";
import '../styles/todo.css'
import AOS from 'aos';
import 'aos/dist/aos.css';

export const TodoList = () => {


    useEffect(() => {
            AOS.init({

            })
    }, [])

    const { todo , addTodo , removeTodo} = useTodo()

    const [ name, setName ] = useState('')
    const [ desc, setDesc ] = useState('')

    const [ search, setSearch ] = useState('')

    const addTodos = () => {
        if ( !name || !desc ) {
            const noty = toast.warning('упссс ошибка заполните поле ')
            return
        }

        addTodo(name,desc)
        const not = toast.success('успешно!')
        setName('')
        setDesc('')
    }



    const datas = todo.filter((t) => t.name.toLowerCase().includes(search.toLowerCase()))



    return (
        <>
            <ToastContainer/>

            <h1 className="title">
                TodoList
            </h1>

            <hr className="line"/>

            <div className="inputs">

                <input
                    type="text"
                    value={ search }
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder=" 🔍 "
                />

                <input
                    className="input"
                    type="text"
                    value={ name }
                    onChange={(e) => setName(e.target.value)}
                    placeholder=" enter name.... "
                />

                <input
                    className="input"
                    type="text"
                    value={ desc }
                    onChange={(e) => setDesc(e.target.value)}
                    placeholder=" enter desc.... "
                />

                <button
                    className="create-btn"
                    onClick={addTodos}
                >
                    create
                </button>
            </div>

            <div className="todo-wrapper">

                { datas.length === 0 && <p>упс ничего не найдено или просто создайте задачу</p> }
                {
                    datas?.map((t) => (
                        <div className="todo-card" data-aos={'zoom-in-up'} data-aos-duration="2000">

                <span className="todo-title">
                    { t?.name }
                </span>

                            <p className="todo-desc">
                                { t?.desc }
                            </p>

                            <button
                                className="delete-btn"
                                onClick={() => {
                                    setTimeout(() => {
                                        removeTodo(t?.id)
                                    }, 200)
                                    const not = toast.error('удалено!')
                                }}
                            >
                                deleate
                            </button>

                        </div>
                    ))
                }
            </div>
        </>
    )
}