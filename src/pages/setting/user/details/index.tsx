interface UserDetailsProps {
  id: string
}

const UserDetails: BaseFc<UserDetailsProps, unknown> = (props) => {
  return (
    <div>
      <h1>User Details</h1>
    </div>
  )
}

UserDetails.beforeEnter = async (props) => {
  // const { id } = props
  console.log(props)
  return {
    id: 1,
  }
}
export default UserDetails
