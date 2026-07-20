import React from 'react'

const comments = [
  {
    name: 'Astha',
    text: 'Senior Software Engineer Working from home from Mumbai',
    replies: [
      {
        name: 'Abhishek',
        text: 'Senior Software Engineer Working from home from Mumbai',
        replies: [
          {
            name: 'Aditya',
            text: 'Senior Software Engineer Working from home from Mumbai',
            replies: [],
          },
        ],
      },
      {
        name: 'Rahul',
        text: 'Senior Software Engineer Working from home from Mumbai',
        replies: [
          {
            name: 'Amit',
            text: 'Senior Software Engineer Working from home from Mumbai',
            replies: [
              {
                name: 'Vishal',
                text: 'Senior Software Engineer Working from home from Mumbai',
                replies: [
                  {
                    name: 'Prakhar',
                    text: 'Senior Software Engineer Working from home from Mumbai',
                    replies: [
                      {
                        name: 'Vishakha',
                        text: 'Senior Software Engineer Working from home from Mumbai',
                        replies: [
                          {
                            name: 'Priya',
                            text: 'Senior Software Engineer Working from home from Mumbai',
                            replies: [],
                          },
                        ],
                      },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        name: 'Akshata',
        text: 'Senior Software Engineer Working from home from Mumbai',
        replies: [
          {
            name: 'Nutan',
            text: 'Senior Software Engineer Working from home from Mumbai',
            replies: [],
          },
        ],
      },
    ],
  },
  {
    name: 'Laxmi',
    text: 'Senior Software Engineer Working from home from Mumbai',
    replies: [
      {
        name: 'Lallu',
        text: 'Senior Software Engineer Working from home from Mumbai',
        replies: [],
      },
    ],
  },
  {
    name: 'Himanshu',
    text: 'Senior Software Engineer Working from home from Mumbai',
    replies: [],
  },
  {
    name: 'Bedsheet',
    text: 'Senior Software Engineer Working from home from Mumbai',
    replies: [],
  },

  {
    name: 'Tshirt',
    text: 'Senior Software Engineer Working from home from Mumbai',
    replies: [],
  },
  {
    name: 'Pencil',
    text: 'Senior Software Engineer Working from home from Mumbai',
    replies: [],
  },
  {
    name: 'Laptop',
    text: 'Senior Software Engineer Working from home from Mumbai',
    replies: [],
  },
]

const Comment = ({ comment }) => {
  return (
    <div className='flex flex-row bg-gray-100 rounded shadow p-4'>
      <img
        alt='user'
        src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRc5RoohZ-Qra7bGP-hiK3dL8yyNZum2nc958IOTmIdyA&s=10'
        className='h-8 w-8'
      />
      <div className='mx-5'>
        <h1 className='font-bold'>{comment.name}</h1>
        <p>{comment.text}</p>
      </div>
    </div>
  )
}

const CommentsList = ({ commentsList }) => {
  return (
    <div>
      {commentsList.map((commet) => (
        <div className='border-l border-l-gray-700'>
          <Comment comment={commet} />
          <div className='my-3 mx-6'>
            <CommentsList commentsList={commet.replies} />
          </div>
        </div>
      ))}
    </div>
  )
}

const CommentsContainer = () => {
  return (
    <div className='m-2 p-2'>
      <h1 className='font-bold text-xl m-2'>{comments.length} Comments</h1>
      <div>
        <CommentsList commentsList={comments} />
      </div>
    </div>
  )
}

export default CommentsContainer
