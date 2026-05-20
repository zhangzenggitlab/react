import { Link, type LinkProps } from 'react-router-dom'

export type BaseLinkProps = LinkProps

export const BaseLink = (props: BaseLinkProps) => {
  return <Link {...props}></Link>
}
