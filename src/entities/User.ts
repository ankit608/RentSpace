import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from "typeorm";

enum PaymentMethod {
  CREDIT_CARD = "credit_card",
  DEBIT_CARD = "debit_card",
  PAYPAL = "paypal",
  STRIPE = "stripe",
  UPI = "upi",
}

enum PropertyType {
  APARTMENT = "apartment",
  HOUSE = "house",
  VILLA = "villa",
  OFFICE = "office",
  SHOP = "shop",
  OTHER = "other",
}

enum RoomType {
  SINGLE = "single",
  DOUBLE = "double",
  TRIPLE = "triple",
  QUAD = "quad",
  QUEEN = "queen",
  KING = "king",
  OTHER = "other",
}

enum RoomSize {
  ONE_BHK = "1bhk",
  TWO_BHK = "2bhk",
  THREE_BHK = "3bhk",
  STUDIO = "studio",
  PENTHOUSE = "penthouse",
  OTHER = "other",
}

enum RoomStatus {
  AVAILABLE = "available",
  BOOKED = "booked",
  OCCUPIED = "occupied",
  RESERVED = "reserved",
  MAINTENANCE = "maintenance",
  OTHER = "other",
}

@Entity("Tenant")
export class User {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ type: "varchar", unique: true })
  email!: string;

  @Column({ type: "varchar", unique: true })
  password!: string;

  @Column({ type: "varchar" })
  name!: string;

  @CreateDateColumn({ name: "created_at", type: "timestamptz" })
  createdAt!: Date;

  @UpdateDateColumn({ name: "updated_at", type: "timestamptz" })
  updatedAt!: Date;

  @OneToMany(() => Property, (property) => property.owner)
  properties!: Property[];

  @OneToMany(() => Contract, (contract) => contract.tenant)
  contracts!: Contract[];

  @OneToMany(() => Order, (order) => order.tenant)
  orders!: Order[];

  @OneToMany(() => Payment, (payment) => payment.tenant)
  payments!: Payment[];
}

@Entity("Property")
export class Property {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ type: "varchar" })
  name!: string;

  @Column({ type: "varchar" })
  address!: string;

  @Column({ type: "varchar" })
  city!: string;

  @Column({ type: "varchar" })
  state!: string;

  @Column({ type: "boolean", default: false })
  Independent!: boolean;

  @Column({ type: "enum", enum: PropertyType, default: PropertyType.OTHER })
  type!: PropertyType;

  @ManyToOne(() => User, (user) => user.properties, { nullable: false })
  @JoinColumn({ name: "OwnerId" })
  owner!: User;

  @OneToMany(() => Room, (room) => room.property)
  rooms!: Room[];

  @OneToMany(() => Contract, (contract) => contract.property)
  contracts!: Contract[];

  @OneToMany(() => Order, (order) => order.property)
  orders!: Order[];

  @OneToMany(() => Payment, (payment) => payment.property)
  payments!: Payment[];
}

@Entity("contract")
export class Contract {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ type: "timestamptz" })
  StartDate!: Date;

  @Column({ type: "timestamptz" })
  EndDate!: Date;

  @Column({ type: "decimal", precision: 12, scale: 2 })
  RentAmount!: number;

  @Column({ type: "decimal", precision: 12, scale: 2 })
  DepositAmount!: number;

  @Column({ type: "int" })
  LeaseTerm!: number;

  @Column({ type: "varchar", nullable: true })
  RentAgreementPDF!: string;

  @Column({ type: "varchar" })
  Status!: string;

  @CreateDateColumn({ name: "created_at", type: "timestamptz" })
  CreatedAt!: Date;

  @UpdateDateColumn({ name: "updated_at", type: "timestamptz" })
  UpdatedAt!: Date;

  @ManyToOne(() => User, (user) => user.contracts, { nullable: false })
  @JoinColumn({ name: "TenantId" })
  tenant!: User;

  @ManyToOne(() => Property, (property) => property.contracts, {
    nullable: false,
  })
  @JoinColumn({ name: "PropertyId" })
  property!: Property;
}

@Entity("Room")
export class Room {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ type: "varchar" })
  Name!: string;

  @Column({ type: "decimal", precision: 12, scale: 2 })
  RentAmount!: number;

  @Column({ type: "varchar" })
  Description!: string;

  @Column({ type: "int" })
  Floor!: number;

  @Column({ type: "int" })
  RoomNumber!: number;

  @Column({ type: "enum", enum: RoomSize, default: RoomSize.OTHER })
  Size!: RoomSize;

  @Column({ type: "enum", enum: RoomType, default: RoomType.OTHER })
  Type!: RoomType;

  @Column({ type: "enum", enum: RoomStatus, default: RoomStatus.AVAILABLE })
  status!: RoomStatus;

  @Column({ type: "boolean", default: false })
  Occupancy!: boolean;

  @Column({ type: "int", default: 1 })
  MaxOccupancy!: number;

  @CreateDateColumn({ name: "created_at", type: "timestamptz" })
  CreatedAt!: Date;

  @UpdateDateColumn({ name: "updated_at", type: "timestamptz" })
  UpdatedAt!: Date;

  @ManyToOne(() => Property, (property) => property.rooms, { nullable: false })
  @JoinColumn({ name: "PropertyId" })
  property!: Property;

  @OneToMany(() => Order, (order) => order.room)
  orders!: Order[];

  @OneToMany(() => Payment, (payment) => payment.room)
  payments!: Payment[];
}

@Entity("Order")
export class Order {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ type: "timestamptz" })
  OrderDate!: Date;

  @Column({ type: "timestamptz" })
  StartDate!: Date;

  @Column({ type: "timestamptz" })
  EndDate!: Date;

  @Column({ type: "decimal", precision: 12, scale: 2 })
  RentAmount!: number;

  @Column({ type: "decimal", precision: 12, scale: 2 })
  DepositAmount!: number;

  @Column({ type: "varchar" })
  Status!: string;

  @Column({ type: "enum", enum: PaymentMethod })
  PaymentMethod!: PaymentMethod;

  @Column({ type: "varchar" })
  PaymentStatus!: string;

  @Column({ type: "timestamptz", nullable: true })
  PaymentDate!: Date;

  @Column({ type: "decimal", precision: 12, scale: 2 })
  PaymentAmount!: number;

  @Column({ type: "varchar" })
  PaymentReference!: string;

  @ManyToOne(() => User, (user) => user.orders, { nullable: false })
  @JoinColumn({ name: "TenantId" })
  tenant!: User;

  @ManyToOne(() => Property, (property) => property.orders, { nullable: false })
  @JoinColumn({ name: "PropertyId" })
  property!: Property;

  @ManyToOne(() => Room, (room) => room.orders, { nullable: false })
  @JoinColumn({ name: "RoomId" })
  room!: Room;

  @OneToMany(() => Payment, (payment) => payment.order)
  payments!: Payment[];
}

@Entity("Payment")
export class Payment {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ type: "decimal", precision: 12, scale: 2 })
  amount!: number;

  @Column({ type: "enum", enum: PaymentMethod })
  method!: PaymentMethod;

  @Column({ type: "varchar" })
  status!: string;

  @Column({ type: "varchar", nullable: true })
  reference!: string;

  @CreateDateColumn({ name: "created_at", type: "timestamptz" })
  createdAt!: Date;

  @ManyToOne(() => Order, (order) => order.payments, { nullable: false })
  @JoinColumn({ name: "OrderId" })
  order!: Order;

  @ManyToOne(() => User, (user) => user.payments, { nullable: false })
  @JoinColumn({ name: "TenantId" })
  tenant!: User;

  @ManyToOne(() => Property, (property) => property.payments, {
    nullable: false,
  })
  @JoinColumn({ name: "PropertyId" })
  property!: Property;

  @ManyToOne(() => Room, (room) => room.payments, { nullable: false })
  @JoinColumn({ name: "RoomId" })
  room!: Room;
}
