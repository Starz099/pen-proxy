import {c_character, d_character, l_character, h_character, o_character, y_character } from "./svgs/characters"

const page = () => {
  return (
    <div className="flex flex-col items-center justify-center gap-10">
      <h1 className="text-3xl font-bold underline">Fixing Assignments</h1>
      {c_character}
      {d_character}
      {l_character}
      {h_character}
      {o_character}
      {y_character}
    </div>
  )
}

export default page
