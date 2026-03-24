// export default function Todo1({ Task, isDone }) {
//   return (
//     <>
//       <ol>
//         <li className="px-10">
//           Hi : {Task},{isDone}
//         </li>
//         <li className="px-10">Hi</li>
//       </ol>
//     </>
//   );
// }

export default function Todo1({ Task, isDone }) {
  // return (
  //   // <>
  //   //   <ol>
  //   //     <li className="px-10">
  //   //       Hi : {Task},{isDone}
  //   //     </li>
  //   //     <li className="px-10">Hi</li>
  //   //   </ol>
  //   // </>
  // );

  return isDone ? <li>Done: {Task}</li> : <li>Not Done Yet:</li>;
}
