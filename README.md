## Thrive Table

This project is a React + TypeScript + Vite SPA with a Material-inspired table and fake user data.

## FAQ

#### Why did you choose tanstack?

Tanstack is a mature and well documented lib with ample community and professional support. With its headless design and hook implementation, it's flexible enough to support most (if not all) use cases.

#### Why no infinite scroll?

Infinite scroll is for social media apps and content dead-zones. No professional user wants to scroll forever to find what they're looking for. The user already knows what they're looking for, and the app should have powerful filtering and search such to get them their answer as fast as possible.

If they don't know what they want, like in a course directory, we (the product owners) should be directing them to the best options. We should be ranking it such that the user gets directed to the most valuable content first (read as value to us, the company).

#### Makefiles???

Makefiles are universally compatible on nix' systems, have oodles of documentation, and are capable of handling the most complex compilation steps. [See linux os]().

#### That UserTable component is pretty long, shouldn't you split it up??

Splitting up a file implies one of 2 things:

1. reusability somewhere else
2. over complexity

As it stands, there's nowhere else to use a table like this so [1.]() is out.

[2.]() If our table is getting too complex to comfortably fit into 1 file, then it's a great opportunity to conduct an evaluation of our components and design systems to see if we need to refactor and clarify.

### Development Setup

#### Prerequisites

- [asdf](https://asdf-vm.com/) for managing runtime versions

#### Install dependencies

```sh
make install
```

#### Run the development server

```sh
make dev
```

#### Run unit tests

```sh
make tests
```

#### Generate fake users

```sh
make fake
```

#### Delete old builds

```sh
make clean
```

#### Build app

```sh
make build
```

#### Deploy app

```sh
make deploy
```

#### Show Makefile help

```sh
make help
```
